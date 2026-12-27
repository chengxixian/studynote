package app.studydock.notes;

import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import android.webkit.JavascriptInterface;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.*;
import org.json.*;

final class AiBridge {
    private static final long MAX_BYTES = 128L * 1024 * 1024;
    private final MainActivity activity;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private volatile Uri[] files = new Uri[0];

    AiBridge(MainActivity activity) { this.activity = activity; }
    void stop() { worker.shutdownNow(); }

    @JavascriptInterface public void pick() {
        activity.runOnUiThread(() -> {
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
            try {
                activity.startActivityForResult(intent, 3);
            } catch (android.content.ActivityNotFoundException e) {
                activity.deliver("aiFiles", new JSONArray(), "未找到系统文件选择器，请先安装文件管理应用");
            }
        });
    }

    @JavascriptInterface public void clear() { files = new Uri[0]; }

    void selected(Uri[] selected) {
        if (selected.length > 6) {
            activity.deliver("aiFiles", new JSONArray(), "最多同时选择 6 个附件");
            return;
        }
        files = selected;
        JSONArray labels = new JSONArray();
        for (Uri file : files) labels.put(nameOf(file));
        activity.deliver("aiFiles", labels, "");
    }

    @JavascriptInterface public void generate(String settings, String prompt, String instruction) {
        Uri[] chosen = files;
        worker.submit(() -> {
            String error = "";
            Object result = JSONObject.NULL;
            try {
                JSONObject config = new JSONObject(settings);
                result = request(config, chosen, prompt, instruction);
            } catch (SocketTimeoutException e) {
                error = "AI 请求超时，请检查电脑上的模型服务";
            } catch (IllegalArgumentException e) {
                error = e.getMessage();
            } catch (IOException e) {
                error = "无法访问 AI API。请检查电脑服务、USB 转发或 HTTPS 地址";
            } catch (Exception e) {
                error = "无法读取 AI 响应或所选文件";
            }
            activity.deliver("aiResult", result, error);
        });
    }

    private String nameOf(Uri uri) {
        try (Cursor cursor = activity.getContentResolver().query(uri,
            new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (cursor != null && cursor.moveToFirst()) {
                String value = cursor.getString(0);
                if (value != null && !value.isEmpty()) return value;
            }
        } catch (RuntimeException ignored) {}
        return "附件";
    }

    private JSONObject request(JSONObject config, Uri[] chosen, String prompt, String instruction) throws Exception {
        URI root = URI.create(config.optString("url", "http://127.0.0.1:18763"));
        boolean loopback = "http".equals(root.getScheme()) && "127.0.0.1".equals(root.getHost());
        boolean https = "https".equals(root.getScheme()) && root.getHost() != null;
        if ((!loopback && !https) || root.getRawUserInfo() != null || root.getQuery() != null || root.getFragment() != null) {
            throw new IllegalArgumentException("请输入 HTTPS API 地址，或使用本机 USB 转发地址");
        }
        String token = config.optString("token");
        if (!loopback && (token.length() < 16 || token.matches(".*[\\r\\n\\s].*"))) {
            throw new IllegalArgumentException("HTTPS 服务需要配置 API 密钥");
        }
        URL url = new URL(root.toString().replaceAll("/+$", "") + "/generate");
        File[] copies = new File[chosen.length];
        HttpURLConnection conn = (HttpURLConnection)url.openConnection();
        try {
            String boundary = "studynote-" + UUID.randomUUID();
            byte[] front = (field(boundary, "prompt", prompt) + field(boundary, "instruction", instruction))
                .getBytes(StandardCharsets.UTF_8);
            byte[] last = ("--" + boundary + "--\r\n").getBytes(StandardCharsets.UTF_8);
            byte[][] headers = new byte[chosen.length][];
            long length = front.length + last.length;
            long fileBytes = 0;
            for (int i = 0; i < chosen.length; i++) {
                String name = nameOf(chosen[i]).replaceAll("[\\r\\n\"\\\\/]", "_");
                headers[i] = ("--" + boundary + "\r\nContent-Disposition: form-data; name=\"files\"; filename=\"" + name
                    + "\"\r\nContent-Type: application/octet-stream\r\n\r\n").getBytes(StandardCharsets.UTF_8);
                copies[i] = File.createTempFile("studynote", ".upload", activity.getCacheDir());
                try (InputStream input = activity.getContentResolver().openInputStream(chosen[i]);
                     OutputStream target = new FileOutputStream(copies[i])) {
                    if (input == null) throw new IOException("No input stream");
                    byte[] buffer = new byte[32768];
                    int n;
                    while ((n = input.read(buffer)) != -1) {
                        fileBytes += n;
                        if (fileBytes > MAX_BYTES) throw new IllegalArgumentException("附件合计超过 128 MiB");
                        target.write(buffer, 0, n);
                    }
                }
                length += headers[i].length + copies[i].length() + 2;
            }
            conn.setRequestMethod("POST");
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(12000);
            conn.setReadTimeout(720000);
            conn.setDoOutput(true);
            conn.setFixedLengthStreamingMode(length);
            conn.setRequestProperty("Content-Type", "multipart/form-data; boundary=" + boundary);
            if (!token.isEmpty()) conn.setRequestProperty("Authorization", "Bearer " + token);
            try (OutputStream out = conn.getOutputStream()) {
                out.write(front);
                for (int i = 0; i < copies.length; i++) {
                    out.write(headers[i]);
                    try (InputStream in = new FileInputStream(copies[i])) {
                        byte[] buffer = new byte[32768];
                        int n;
                        while ((n = in.read(buffer)) != -1) out.write(buffer, 0, n);
                    }
                    out.write('\r');
                    out.write('\n');
                }
                out.write(last);
            }
            int code = conn.getResponseCode();
            if (code >= 300 && code < 400) throw new IllegalArgumentException("AI 服务返回了重定向");
            try (InputStream in = code >= 400 ? conn.getErrorStream() : conn.getInputStream()) {
                ByteArrayOutputStream result = new ByteArrayOutputStream();
                if (in != null) {
                    byte[] buffer = new byte[8192];
                    int n;
                    while ((n = in.read(buffer)) != -1) {
                        if (result.size() + n > 2_000_000) throw new IllegalArgumentException("AI 返回的笔记过大");
                        result.write(buffer,0,n);
                    }
                }
                JSONObject json = new JSONObject(result.toString("UTF-8"));
                if (code >= 400) throw new IllegalArgumentException(json.optString("detail", "AI API 请求失败"));
                return json;
            }
        } finally {
            for (File file : copies) if (file != null) file.delete();
            conn.disconnect();
        }
    }

    private static String field(String boundary, String name, String value) {
        return "--" + boundary + "\r\nContent-Disposition: form-data; name=\"" + name + "\"\r\n\r\n" + value + "\r\n";
    }
}
