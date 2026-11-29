from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)
# Create Database

def create_database():

    conn = sqlite3.connect("fitness.db")

    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            goal TEXT,
            message TEXT
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS subscribers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS plan_selections (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            plan_name TEXT NOT NULL
        )
    """)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS membership_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        plan TEXT NOT NULL,
        message TEXT
    )
""")

    conn.commit()
    conn.close()


create_database()

@app.route("/")
def home():
    return "My Fitness Website Backend is Running!"


@app.route("/api/bmi", methods=["POST"])
def calculate_bmi():

    data = request.get_json()

    weight = float(data["weight"])
    height = float(data["height"])

    bmi = weight / (height * height)

    return jsonify({
        "bmi": round(bmi, 2)
    })

@app.route("/api/contact", methods=["POST"])
def contact_form():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    goal = data.get("goal")
    message = data.get("message")

    # Save data in Database

    conn = sqlite3.connect("fitness.db")
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO contacts (name, email, goal, message)
        VALUES (?, ?, ?, ?)
    """, (name, email, goal, message))

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Contact form submitted successfully!"
    })



@app.route("/api/newsletter", methods=["POST"])
def newsletter():

    data = request.get_json()

    email = data.get("email")

    try:
        conn = sqlite3.connect("fitness.db")
        cursor = conn.cursor()

        cursor.execute(
            "INSERT INTO subscribers (email) VALUES (?)",
            (email,)
        )

        conn.commit()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Successfully subscribed!"
        })

    except sqlite3.IntegrityError:
        return jsonify({
            "success": False,
            "message": "This email is already subscribed!"
        })


@app.route("/api/plan", methods=["POST"])
def select_plan():

    data = request.get_json()

    plan_name = data.get("plan_name")

    conn = sqlite3.connect("fitness.db")
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO plan_selections (plan_name) VALUES (?)",
        (plan_name,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Plan selected successfully!",
        "plan_name": plan_name
    })

@app.route("/api/membership", methods=["POST"])
def membership():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    phone = data.get("phone")
    plan = data.get("plan")
    message = data.get("message")

    conn = sqlite3.connect("fitness.db")
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO membership_requests
        (name, email, phone, plan, message)
        VALUES (?, ?, ?, ?, ?)
    """, (name, email, phone, plan, message))

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Membership request submitted successfully!"
    })

if __name__ == "__main__":
    app.run(debug=True)