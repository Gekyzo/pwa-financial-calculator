package io.github.gekyzo.compound;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.nio.charset.StandardCharsets;

public final class MainActivity extends Activity {
  private static final String ORIGIN = "https://appassets.androidplatform.net/";
  private ValueCallback<Uri[]> chooser;
  private String backup;

  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    WebView view = new WebView(this);
    view.setOnApplyWindowInsetsListener((v, insets) -> {
      v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
          insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
      return insets;
    });
    WebSettings settings = view.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    settings.setAllowFileAccess(false);
    settings.setAllowContentAccess(false);
    settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
    view.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
        return true;
      }

      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
        Uri uri = request.getUrl();
        String path = uri.getPath();
        if (uri.toString().startsWith(ORIGIN) && path != null && !path.contains("..")) {
          String mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(
              path.substring(path.lastIndexOf('.') + 1));
          if (path.endsWith(".js")) mime = "text/javascript";
          if (path.endsWith(".woff2")) mime = "font/woff2";
          try {
            return new WebResourceResponse(mime, null, getAssets().open(path.substring(1)));
          } catch (IOException ignored) {}
        }
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Missing", null, null);
      }
    });
    view.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback,
          FileChooserParams params) {
        if (chooser != null) chooser.onReceiveValue(null);
        chooser = callback;
        startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json"), 1);
        return true;
      }
    });
    view.addJavascriptInterface(new Object() {
      @JavascriptInterface public void save(String filename, String json) {
        runOnUiThread(() -> {
          if (backup != null) return;
          backup = json;
          startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
              .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json")
              .putExtra(Intent.EXTRA_TITLE, filename), 2);
        });
      }
    }, "CompoundAndroid");
    setContentView(view);
    view.loadUrl(ORIGIN + "index.html");
  }

  @Override protected void onActivityResult(int request, int result, Intent data) {
    super.onActivityResult(request, result, data);
    Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
    if (request == 1 && chooser != null) {
      chooser.onReceiveValue(uri == null ? null : new Uri[]{uri});
      chooser = null;
    } else if (request == 2) {
      String json = backup;
      backup = null;
      if (uri == null) return;
      try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
        if (out == null || json == null) throw new IOException();
        out.write(json.getBytes(StandardCharsets.UTF_8));
      } catch (IOException | SecurityException error) {
        Toast.makeText(this, R.string.export_error, Toast.LENGTH_LONG).show();
      }
    }
  }
}
