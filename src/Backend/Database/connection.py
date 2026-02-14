import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host='localhost',
        user='root',
        password='shg@#10@A1#bop1#',
        database='ai_resume'
    )
