package app.studydock.notes;
import android.webkit.*;
import android.content.*;
import android.security.keystore.*;
import android.util.Base64;
import java.io.*;
import java.net.*;
import java.util.*;
import java.util.concurrent.*;
import java.security.KeyStore;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;
import org.json.*;

public final class QuarkBridge {
    private final WebView view;
    private final SharedPreferences prefs;
    private final ExecutorService pool=Executors.newFixedThreadPool(3);
    private static final String ALIAS="studynote.quark";
    private static final int MAX=8*1024*1024;
    QuarkBridge(WebView w){
        view=w;
        prefs=w.getContext().getSharedPreferences("private_sync",0);
    }
    void stop(){pool.shutdownNow();}
    private SecretKey key() throws Exception {
        KeyStore ks=KeyStore.getInstance("AndroidKeyStore");
        ks.load(null);
        if(ks.containsAlias(ALIAS))return (SecretKey)ks.getKey(ALIAS,null);
        KeyGenerator kg=KeyGenerator.getInstance("AES","AndroidKeyStore");
        kg.init(new KeyGenParameterSpec.Builder(ALIAS,KeyProperties.PURPOSE_ENCRYPT|KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return kg.generateKey();
    }
    private static String encode(byte[] b){return Base64.encodeToString(b,Base64.NO_WRAP);}
    @JavascriptInterface public synchronized boolean save(String data){
        try{
            if(data.isEmpty())return prefs.edit().clear().commit();
            Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.ENCRYPT_MODE,key());
            String text=encode(c.getIV())+"."+encode(c.doFinal(data.getBytes("UTF-8")));
            return prefs.edit().putString("session",text).commit();
        }catch(Exception e){return false;}
    }
    @JavascriptInterface public synchronized String load(){
        try{
            String text=prefs.getString("session","");
            if(text.isEmpty())return "";
            String[] p=text.split("\\.");
            Cipher c=Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.DECRYPT_MODE,key(),new GCMParameterSpec(128,Base64.decode(p[0],0)));
            return new String(c.doFinal(Base64.decode(p[1],0)),"UTF-8");
        }catch(Exception e){return "";}
    }
    @JavascriptInterface public void send(int id,String json){
        pool.execute(()->{
            String result;
            try{result=perform(new JSONObject(json)).toString();}
            catch(Exception e){result="null";}
            final String call="window.quarkReply("+id+","+result+")";
            view.post(()->view.evaluateJavascript(call,null));
        });
    }
    private JSONObject perform(JSONObject req)throws Exception{
        URI uri=new URI(req.getString("url"));
        String host=uri.getHost();
        if(!"https".equals(uri.getScheme()) || host==null || uri.getRawUserInfo()!=null || uri.getPort()!=-1)throw new IOException();
        boolean api=Arrays.asList("pan.quark.cn","drive.quark.cn","drive-pc.quark.cn").contains(host);
        boolean pds=host.endsWith(".pds.quark.cn");
        if(!(api||pds||host.equals("uop.quark.cn")||host.endsWith(".drive.quark.cn")||host.endsWith(".aliyuncs.com")))throw new IOException();
        String method=req.getString("method");
        if(!method.matches("GET|POST|PUT"))throw new IOException();
        HttpURLConnection c=(HttpURLConnection)uri.toURL().openConnection();
        try{
            c.setInstanceFollowRedirects(false);
            c.setUseCaches(false);
            c.setConnectTimeout(16000);
            c.setReadTimeout(45000);
            c.setRequestMethod(method);
            JSONObject headers=req.getJSONObject("headers");
            Iterator<String> it=headers.keys();
            while(it.hasNext()){
                String k=it.next(),v=headers.getString(k);
                if(k.equalsIgnoreCase("Cookie")&&!api&&!pds)throw new IOException();
                if(!k.matches("[A-Za-z0-9_-]+")||v.contains("\r")||v.contains("\n"))throw new IOException();
                if(!k.equalsIgnoreCase("Host")&&!k.equalsIgnoreCase("Content-Length"))c.setRequestProperty(k,v);
            }
            if(req.has("body")){
                byte[] b=Base64.decode(req.getString("body"),0);
                c.setDoOutput(true);
                c.setFixedLengthStreamingMode(b.length);
                try(OutputStream out=c.getOutputStream()){out.write(b);}
            }
            int status=c.getResponseCode();
            JSONObject h=new JSONObject();
            for(Map.Entry<String,List<String>> e:c.getHeaderFields().entrySet()){
                if(e.getKey()!=null)h.put(e.getKey().toLowerCase(Locale.ROOT),android.text.TextUtils.join("\n",e.getValue()));
            }
            int limit=Math.min(MAX,req.optInt("max",MAX));
            ByteArrayOutputStream bytes=new ByteArrayOutputStream();
            try(InputStream in=status>=400?c.getErrorStream():c.getInputStream()){
                if(in!=null){
                    byte[] buf=new byte[16384];
                    int n;
                    while((n=in.read(buf))!=-1){
                        if(bytes.size()+n>limit)throw new IOException();
                        bytes.write(buf,0,n);
                    }
                }
            }
            return new JSONObject().put("headers",h).put("status",status).put("data",encode(bytes.toByteArray()));
        }finally{c.disconnect();}
    }
}
