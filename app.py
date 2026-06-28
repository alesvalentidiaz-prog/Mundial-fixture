from flask import Flask, render_template, send_from_directory, jsonify

app = Flask(__name__)

# Ruta principal
@app.route('/')
def index():
    return render_template('index.html')

# Ruta para servir el archivo fixture.json
@app.route('/fixture.json')
def servir_fixture():
    return send_from_directory('.', 'fixture.json')

# Si usás base de datos, tus otras rutas van acá...

if __name__ == '__main__':
    app.run(debug=True)