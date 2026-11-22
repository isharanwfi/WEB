import json
from flask import Flask, request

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

@app.route('/add')
def add_word():
    args = request.args
    en = args.get("en")
    fi = args.get("fi")

    if not en or not fi:
        return {"error": "Both 'en' and 'fi' parameters are required"}, 400

    # Store English key in lowercase so case-insensitive search works
    dictionary[en.lower()] = fi

    # Write the updated dictionary back to dictionary.json
    with open("dictionary.json", "w", encoding="utf-8") as file:
        json.dump(dictionary, file, ensure_ascii=False, indent=2)

    response = {
        "English": en,
        "Finnish": fi,
        "status": "added"
    }
    return response

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
