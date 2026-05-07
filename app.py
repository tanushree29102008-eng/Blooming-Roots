from flask import Flask, request, jsonify, render_template_string
import sqlite3
import hashlib

app = Flask(__name__)
app.secret_key = 'blooming_roots_secret_key'  # Needed for session if we used it, here good practice

# Database Configuration
DB_NAME = "blooming_roots.db"

# --- DATABASE HELPER FUNCTIONS ---
def get_db_connection():
    conn = sqlite3.connect('DB_NAME')
    conn.row_factory = sqlite3.Row # Allows accessing columns by name
    return conn

def init_db():
    """Initialize the database with tables if they don't exist."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Users Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            mobile TEXT
        )
    ''')
    
    # Products Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT,
            price REAL,
            rating REAL,
            image_key TEXT,
            weight TEXT
        )
    ''')

    # Orders Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT,
            address TEXT,
            total REAL,
            status TEXT DEFAULT 'Pending'
        )
    ''')

    # Feedback Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT,
            rating TEXT,
            message TEXT
        )
    ''')
    
    # Check if products are empty, if so, seed basic data so the frontend isn't empty
    cursor.execute('SELECT count(*) FROM products')
    if cursor.fetchone()[0] == 0:
        print("Seeding database with initial products...")
        products = [
            ('Snake Plant', 'Indoor', 199, 4.8, 'snake', None),
            ('Money Plant', 'Indoor', 149, 4.5, 'money', None),
            ('Areca Palm', 'Indoor', 199, 4.7, 'areca', None),
            ('Peace Lily', 'Indoor', 250, 4.6, 'peace', None),
            ('Tomato Seeds', 'Seeds', 540, 4.2, 'tomato', '1 Kg'),
            ('Garden Khurpies', 'Tools', 159, 4.6, 'khurpies', None)
        ]
        cursor.executemany('INSERT INTO products (name, category, price, rating, image_key, weight) VALUES (?, ?, ?, ?, ?, ?)', products)
        
    conn.commit()
    conn.close()

# Initialize DB on startup
init_db()

# --- ROUTES ---

@app.route('/')
def home():
    # In a real scenario, you might serve the HTML file here.
    # For this exercise, we assume the HTML file is opened directly in browser 
    # fetching data from these endpoints.
    return "Backend is Running. Please open the HTML file to view the site."

@app.route('/api/products', methods=['GET'])
def get_products():
    conn = get_db_connection()
    products = conn.execute('SELECT * FROM products').fetchall()
    conn.close()
    
    product_list = []
    for p in products:
        product_list.append({
            'id': p['id'],
            'name': p['name'],
            'category': p['category'],
            'price': p['price'],
            'rating': p['rating'],
            'imageKey': p['image_key'],
            'weight': p['weight']
        })
    return jsonify(product_list)

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    username = data.get('name')
    email = data.get('email')
    password = data.get('password')
    mobile = data.get('mobile')

    if not username or not email or not password:
        return jsonify({'error': 'Missing fields'}), 400

    # Simple hash for demonstration (In production, use werkzeug.security)
    hashed_pw = hashlib.sha256(password.encode()).hexdigest()

    try:
        conn = get_db_connection()
        conn.execute(
            'INSERT INTO users (username, email, password, mobile) VALUES (?, ?, ?, ?)',
            (username, email, hashed_pw, mobile)
        )
        conn.commit()
        conn.close()
        return jsonify({'message': 'Account created successfully', 'user': username}), 201
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Email already exists'}), 400

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email') # Or username based on frontend input
    password = data.get('password')
    
    hashed_pw = hashlib.sha256(password.encode()).hexdigest()

    conn = get_db_connection()
    # Checking against email or username for flexibility
    user = conn.execute(
        'SELECT * FROM users WHERE (email = ? OR username = ?) AND password = ?',
        (email, email, hashed_pw)
    ).fetchone()
    conn.close()

    if user:
        return jsonify({'message': 'Login successful', 'user': user['username']}), 200
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/api/feedback', methods=['POST'])
def feedback():
    data = request.json
    conn = get_db_connection()
    conn.execute(
        'INSERT INTO feedback (name, email, rating, message) VALUES (?, ?, ?, ?)',
        (data.get('name'), data.get('email'), data.get('rating'), data.get('message'))
    )
    conn.commit()
    conn.close()
    return jsonify({'message': 'Feedback received'}), 200

@app.route('/api/order', methods=['POST'])
def order():
    data = request.json
    username = data.get('username') # In a real app, use session/token
    address = data.get('address')
    # total = data.get('total') # You can add total calculation logic here
    
    conn = get_db_connection()
    conn.execute(
        'INSERT INTO orders (username, address, total, status) VALUES (?, ?, ?, ?)',
        (username, address, 0, 'Placed') # Total 0 for demo
    )
    conn.commit()
    conn.close()
    return jsonify({'message': 'Order placed successfully'}), 200

# --- SIMPLE CORS MIDDLEWARE (Since we can't import flask_cors) ---
@app.after_request
def add_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    if request.method == 'OPTIONS':
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
        response.headers['Access-Control-Allow-Methods'] = 'POST, GET, OPTIONS'
    return response

if __name__ == '__main__':
    app.run(debug=True, port=5000)