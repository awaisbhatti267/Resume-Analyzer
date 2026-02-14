from flask import Blueprint, request, jsonify
from Database.connection import get_connection
import bcrypt
import smtplib
import secrets
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

auth = Blueprint("auth", __name__)

@auth.route('/default', methods=["POST"])
def default_route():
    print('Hello, world')
    return jsonify({'message': "error"})


# ============================================================
#                SIGNUP  (HASHED PASSWORD)
# ============================================================

@auth.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    # 🔐 Hash password
    hashed_pw = bcrypt.hashpw(
        password.encode('utf-8'),
        bcrypt.gensalt()
    ).decode('utf-8')

    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO auth (Name, Email, Password) VALUES (%s, %s, %s)",
            (name, email, hashed_pw)
        )
        conn.commit()
        return jsonify({"message": "✅ User Created"}), 201

    except Exception as e:
        conn.rollback()

        if "1062" in str(e):  # Duplicate
            if "Name" in str(e):
                return jsonify({"message": "❌ Username already exists"}), 409
            elif "Email" in str(e):
                return jsonify({"message": "❌ Email already exists"}), 409

        return jsonify({"message": f"⚠️ Error: {str(e)}"}), 400

    finally:
        cursor.close()
        conn.close()


# ============================================================
#                          LOGIN
# ============================================================

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    identifier = data.get('identifier')  # Name or Email
    password = data.get('password')

    if not identifier or not password:
        return jsonify({"message": "All fields are required"}), 400

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM auth WHERE Name=%s OR Email=%s",
        (identifier, identifier)
    )
    user = cursor.fetchone()

    if not user:
        return jsonify({"message": "❌ User not found"}), 404

    # 🔐 Verify password (hashed)
    if not bcrypt.checkpw(password.encode('utf-8'), user['Password'].encode('utf-8')):
        return jsonify({"message": "❌ Invalid password"}), 401

    return jsonify({
        "message": "",
        "user": {
            "id": user['ID'],
            "name": user['Name'],
            "email": user['Email']
        }
    }), 200


# ============================================================
#                 FORGET PASSWORD (SEND EMAIL)
# ============================================================

@auth.route('/forget-password', methods=['POST'])
def forgot_password():
    data = request.get_json()
    email = data.get('email')

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM auth WHERE Email=%s", (email,))
    user = cursor.fetchone()

    if not user:
        cursor.close()
        conn.close()
        return jsonify({"message": "❌ No account found with this email"}), 404

    # Generate reset token
    token = secrets.token_urlsafe(32)

    # Save token
    cursor.execute("UPDATE auth SET reset_token=%s WHERE Email=%s", (token, email))
    conn.commit()

    cursor.close()
    conn.close()

    # Send email
    send_reset_email(email, token)

    return jsonify({"message": "✅ Password reset link sent to your email"}), 200



# ============================================================
#               CHECK TOKEN VALIDITY
# ============================================================

@auth.route('/reset-password/<token>', methods=['GET'])
def validate_token(token):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM auth WHERE reset_token=%s", (token,))
    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if user:
        return jsonify({"valid": True, "message": "Token is valid"}), 200
    else:
        return jsonify({"valid": False, "message": "Invalid or expired token"}), 400



# ============================================================
#                  RESET PASSWORD (HASHED)
# ============================================================

@auth.route('/reset-password/<token>', methods=['POST'])
def reset_password(token):
    data = request.get_json()
    new_password = data.get('new_password')

    if not new_password:
        return jsonify({"message": "❌ Password required"}), 400

    # 🔐 Hash new password
    hashed_pw = bcrypt.hashpw(
        new_password.encode('utf-8'),
        bcrypt.gensalt()
    ).decode('utf-8')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE auth SET Password=%s, reset_token=NULL WHERE reset_token=%s",
        (hashed_pw, token)
    )
    conn.commit()

    if cursor.rowcount == 0:
        cursor.close()
        conn.close()
        return jsonify({"message": "❌ Invalid or expired token"}), 400

    cursor.close()
    conn.close()

    return jsonify({"message": "✅ Password updated"}), 200



# ============================================================
#                        SEND EMAIL
# ============================================================

def send_reset_email(to_email, token):
    sender = "quicksportmoments@gmail.com"
    password = "tlts gwlq tiry priw"   # Gmail App Password
    reset_link = f"http://localhost:5173/ResetPass/{token}"

    html = f"""
    <html>
    <body style="font-family: Arial; background-color: #f9f9f9; padding: 30px;">
        <table width="600" style="margin:auto; background:white; border-radius:10px;">
            <tr style="background-color:#007bff; color:white;">
                <td style="padding:20px; text-align:center; font-size:22px;">Password Reset Request</td>
            </tr>
            <tr>
                <td style="padding:30px; color:#333;">
                    <p>Hello,</p>
                    <p>We received a password reset request. Click below to continue:</p>
                    <p style="text-align:center;">
                        <a href="{reset_link}" style="background:#007bff; color:white; padding:12px 25px; border-radius:5px; text-decoration:none;">Reset Password</a>
                    </p>
                    <p>If you didn't request this, ignore the email.</p>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """

    msg = MIMEMultipart("alternative")
    msg["Subject"] = "Password Reset Request"
    msg["From"] = sender
    msg["To"] = to_email
    msg.attach(MIMEText(html, "html"))

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(sender, password)
            server.sendmail(sender, to_email, msg.as_string())
        print(f"✅ Reset email sent to {to_email}")
    except Exception as e:
        print("❌ Error sending email:", e)
