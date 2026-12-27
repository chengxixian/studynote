package app.studydock.notes;
import android.app.*;
import android.view.WindowInsets;
import android.content.*;
import android.os.*;
import android.net.Uri;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.util.regex.*;
import org.json.*;

public class MainActivity extends Activity {
    WebView web;
    QuarkBridge bridge;
    AiBridge ai;
    private boolean pageReady;
    private String pendingLink="", lastClipboardLink="";
    private static final Pattern QUARK_LINK = Pattern.compile("https://pan\\.quark\\.cn/s/[a-zA-Z0-9]{4,64}(?![a-zA-Z0-9])");
    private static final Pattern PASSCODE = Pattern.compile("(?:提取码|访问码|pwd)[:：= ]*([a-zA-Z0-9]{4,8})");
    protected void onDestroy(){ai.stop();bridge.stop();web.destroy();super.onDestroy();}
    ValueCallback<Uri[]> picker;
    String pending;
    static final String HOME="https://appassets.androidplatform.net/";
    public void onCreate(Bundle b){
        super.onCreate(b);
        web=new WebView(this);
        FrameLayout safeArea=new FrameLayout(this);
        safeArea.addView(web,FrameLayout.LayoutParams.MATCH_PARENT,FrameLayout.LayoutParams.MATCH_PARENT);
        setContentView(safeArea);
        if(Build.VERSION.SDK_INT>=30){
            getWindow().setDecorFitsSystemWindows(false);
            safeArea.setOnApplyWindowInsetsListener((v,w)->{
                android.graphics.Insets i=w.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                v.setPadding(i.left,i.top,i.right,i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        bridge=new QuarkBridge(web);
        web.addJavascriptInterface(bridge,"QuarkNative");
        ai=new AiBridge(this);
        web.addJavascriptInterface(ai,"StudyAiNative");
        web.setWebViewClient(new WebViewClient(){
            public void onPageFinished(WebView w,String url){
                pageReady=true;
                if(!pendingLink.isEmpty()){ receiveSharedText(pendingLink,true);pendingLink=""; }
                else if(hasWindowFocus()) checkClipboard();
            }
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){return true;}
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r){
                Uri u=r.getUrl();
                if(u.toString().startsWith(HOME)){
                    String file=u.getPath();
                    if(file!=null && file.startsWith("/"))file=file.substring(1);
                    boolean allowed=file!=null && !file.contains("..") && !file.contains("\\") && (
                        file.equals("index.html") || file.matches("[a-z0-9.\\-]+[.](js|css)") ||
                        file.matches("katex-font-[A-Za-z0-9_.\\-]+[.](woff2|woff|ttf)"));
                    if(allowed){
                        String mime=file.endsWith(".html")?"text/html":file.endsWith(".js")?"application/javascript":
                            file.endsWith(".css")?"text/css":file.endsWith(".woff2")?"font/woff2":
                            file.endsWith(".woff")?"font/woff":file.endsWith(".ttf")?"font/ttf":"text/plain";
                        try{return new WebResourceResponse(mime,mime.startsWith("font/")?null:"UTF-8",getAssets().open(file));}catch(IOException ignored){}
                    }
                }
                return new WebResourceResponse("text/plain","UTF-8",null);
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> c,FileChooserParams p){
                if(picker!=null)picker.onReceiveValue(null);
                picker=c;
                Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,p.getMode()==FileChooserParams.MODE_OPEN_MULTIPLE);
                try{
                    startActivityForResult(i,1);
                }catch(android.content.ActivityNotFoundException e){
                    picker.onReceiveValue(null);picker=null;
                    notifyUser("未找到系统文件选择器，请先安装文件管理应用");
                }
                return true;
            }
            public boolean onJsPrompt(WebView v,String url,String msg,String value,JsPromptResult result){
                if(!url.equals(HOME+"index.html"))return false;
                if("share-note-link".equals(msg)){
                    result.confirm("ok");
                    Intent intent=new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,value);
                    startActivity(Intent.createChooser(intent,"分享笔记链接"));
                    return true;
                }
                if(!"export-json".equals(msg))return false;
                pending=value;
                result.confirm("ok");
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE,"studynote.json"),2);
                return true;
            }
        });
        acceptIntent(getIntent());
        web.loadUrl(HOME+"index.html");
    }
    void deliver(String method, Object value, String message){
        runOnUiThread(() -> {
            if (isDestroyed()) return;
            web.evaluateJavascript("window."+method+" && window."+method+"("+
                (value instanceof String ? JSONObject.quote((String)value) : String.valueOf(value))+","+JSONObject.quote(message)+")",null);
        });
    }
    @Override public void onWindowFocusChanged(boolean hasFocus){
        super.onWindowFocusChanged(hasFocus);
        if(hasFocus && pageReady)checkClipboard();
    }
    @Override protected void onNewIntent(Intent intent){
        super.onNewIntent(intent);
        acceptIntent(intent);
    }
    private void acceptIntent(Intent intent){
        if(Intent.ACTION_SEND.equals(intent.getAction())){
            CharSequence value=intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
            if(value!=null)receiveSharedText(value.toString(),true);
        }
    }
    private void checkClipboard(){
        ClipboardManager clipboard=getSystemService(ClipboardManager.class);
        if(clipboard==null || !clipboard.hasPrimaryClip())return;
        ClipData clip=clipboard.getPrimaryClip();
        if(clip==null || clip.getItemCount()==0)return;
        CharSequence text=clip.getItemAt(0).getText();
        if(text!=null)receiveSharedText(text.toString(),false);
    }
    private void receiveSharedText(String text,boolean explicit){
        if(text.length()>12000)return;
        Matcher link=QUARK_LINK.matcher(text);
        if(!link.find())return;
        Matcher pass=PASSCODE.matcher(text);
        String value=link.group()+(pass.find()?" 提取码："+pass.group(1):"");
        if(!pageReady){pendingLink=value;return;}
        if(!explicit && value.equals(lastClipboardLink))return;
        lastClipboardLink=value;
        deliver("receiveQuarkLink",value,explicit?"share":"clipboard");
    }
    void notifyUser(String msg){runOnUiThread(()->Toast.makeText(this,msg,Toast.LENGTH_SHORT).show());}
    protected void onActivityResult(int code,int status,Intent data){
        super.onActivityResult(code,status,data);
        if(code==3 && status==RESULT_OK && data!=null){
            ClipData clip=data.getClipData();
            if(clip!=null){
                Uri[] items=new Uri[clip.getItemCount()];
                for(int i=0;i<items.length;i++)items[i]=clip.getItemAt(i).getUri();
                ai.selected(items);
            }else if(data.getData()!=null){ai.selected(new Uri[]{data.getData()});}
        }
        if(code==1 && picker!=null){
            Uri[] items=WebChromeClient.FileChooserParams.parseResult(status,data);
            if(status==RESULT_OK && data!=null && data.getClipData()!=null){
                ClipData clip=data.getClipData();
                items=new Uri[clip.getItemCount()];
                for(int i=0;i<items.length;i++)items[i]=clip.getItemAt(i).getUri();
            }
            picker.onReceiveValue(items);picker=null;
        }
        if(code==2){
            String json=pending;pending=null;
            if(status!=RESULT_OK || data==null)return;
            new Thread(()->{
                try(OutputStream out=getContentResolver().openOutputStream(data.getData(),"wt")){
                    out.write(json.getBytes("UTF-8"));
                }catch(Exception e){notifyUser("导出失败，请重试");return;}
                notifyUser("备份已保存");
            }).start();
        }
    }
    public void onBackPressed(){
        web.evaluateJavascript("window.dismissPanel && window.dismissPanel()",x->{if(!"true".equals(x))moveTaskToBack(true);});
    }
}
