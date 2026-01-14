import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const provider = new JunoViewProvider(context.extensionUri);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      "junoView",
      provider
    )
  );
}

class JunoViewProvider implements vscode.WebviewViewProvider {
  constructor(private readonly extensionUri: vscode.Uri) { }

  resolveWebviewView(webviewView: vscode.WebviewView) {
    webviewView.webview.options = {
      enableScripts: true
    };

    webviewView.webview.html = `
      <html>
        <body>
          <h2>Juno Panel</h2>
          <p>ここに Juno の機能を追加していける。</p>
        </body>
      </html>
    `;
  }
}
export function deactivate() { }