import firebase_admin
from firebase_admin import credentials, db

cred = credentials.Certificate("firebase-key.json")

firebase_admin.initialize_app(cred, {
    "databaseURL": "https://phone-tracker-6173e-default-rtdb.firebaseio.com/"
})

def get_devices():
    ref = db.reference("devices")
    return ref.get()