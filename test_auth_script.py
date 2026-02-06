import requests
import json

BASE_URL = "http://localhost:8000"

def test_auth():
    # 1. Signup
    print("Testing Signup...")
    signup_data = {
        "email": "test_user@example.com",
        "password": "testpassword123",
        "name": "Test User"
    }
    try:
        response = requests.post(f"{BASE_URL}/api/auth/signup", json=signup_data)
        if response.status_code == 201:
            print("Signup Success:", response.json())
        elif response.status_code == 400 and "already registered" in response.text:
            print("User already exists, proceeding to login.")
        else:
            print(f"Signup Failed: {response.status_code} {response.text}")
            return
    except Exception as e:
        print(f"Signup Request Error: {e}")
        return

    # 2. Login
    print("\nTesting Login...")
    login_data = {
        "email": "test_user@example.com",
        "password": "testpassword123"
    }
    try:
        response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
        if response.status_code == 200:
            print("Login Success:", response.json())
            token = response.json().get("access_token")
            test_protected_route(token)
        else:
            print(f"Login Failed: {response.status_code} {response.text}")
    except Exception as e:
        print(f"Login Request Error: {e}")

def test_protected_route(token):
    print("\nTesting Protected Route (/api/auth/me)...")
    headers = {"Authorization": f"Bearer {token}"}
    try:
        response = requests.get(f"{BASE_URL}/api/auth/me", headers=headers)
        if response.status_code == 200:
            print("Protected Route Success:", response.json())
        else:
            print(f"Protected Route Failed: {response.status_code} {response.text}")
    except Exception as e:
        print(f"Protected Route Request Error: {e}")

if __name__ == "__main__":
    test_auth()
