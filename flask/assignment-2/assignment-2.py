import json
from flask import Flask

app = Flask(__name__)

with open("dictionary.json", encoding="utf-8") as file:
    dictionary = json.load(file)

@app.route('/translate/<word>')
def translate(word):
    lookup_word = word.lower()
    if lookup_word in dictionary:
        response = {
            "English": word,
            "Finnish": dictionary[lookup_word]
        }
        return response
    else:
        response = {
            "error": "Word not found"
        }
        return response, 404

@app.route('/words')
def get_words():
    return list(dictionary.keys())

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
