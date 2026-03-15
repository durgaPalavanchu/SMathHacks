from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Updated knowledge base focused on Ocean Noise Pollution
QA_DATA = {
    "hello": "Hello! I am EchoBot. I'm here to answer your questions about ocean noise pollution and marine life.",
    "what are you": "I'm a friendly bot here to help you understand how human activity affects the ocean soundscape.",
    "shipping": "Ships create continuous noise that interferes with marine mammals' communication. Large engines mask whale songs over vast distances.",
    "sonar": "Military sonar produces high-intensity sound pulses that can cause hearing damage and mass strandings in whales and dolphins.",
    "mining": "Deep-sea mining generates mechanical vibrations and suction noise that disrupt the quiet deep-ocean ecosystems.",
    "explosions": "Underwater explosions produce sudden, intense shock waves that can be lethal to fish and marine mammals.",
    "whales": "Whales rely on sound for everything – finding food, navigating, and communicating. Noise pollution is a major threat to their survival.",
    "dolphins": "Dolphins use echolocation to see. Loud human noise can confuse their 'acoustic vision' and lead to orientation loss.",
    "fish": "Even fish are affected! Noise can cause stress, mask predator-prey signals, and even damage their hearing organs.",
    "help": "You can ask me about shipping noise, sonar systems, deep-sea mining, or the impacts on specific animals like whales and dolphins."
}

@app.route("/sample-qa", methods=["GET"])
def get_sample_qa():
    return jsonify(QA_DATA)

@app.route("/ask", methods=["POST"])
def ask_bot():
    data = request.json or {}
    message = data.get("message", "").lower()
    
    response_text = "That's an interesting question! I'm still learning about the complexities of ocean acoustics, but I can tell you about shipping, sonar, mining, or how noise affects whales and dolphins."
    
    for key in QA_DATA:
        if key in message:
            response_text = QA_DATA[key]
            break
            
    return jsonify({
        "bot_name": "EchoBot",
        "response": response_text
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5002, debug=True)
