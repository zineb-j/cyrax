
def register_user(client, email="test@example.com", username="testuser"):
    return client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "username": username,
            "password": "SecureTestPassword123!",
        },
    )


def test_register_user_success(client):
    response = register_user(client)

    assert response.status_code == 201

    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["username"] == "testuser"
    assert data["is_active"] is True
    assert "hashed_password" not in data


def test_register_duplicate_email(client):
    register_user(client)

    response = register_user(
        client,
        email="test@example.com",
        username="anotheruser",
    )

    assert response.status_code == 409


def test_login_success(client):
    register_user(client)

    response = client.post(
        "/api/v1/auth/login",
        json={
            "identifier": "testuser",
            "password": "SecureTestPassword123!",
        },
    )

    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"
    assert response.json()["expires_in"] == 1800
    assert response.json()["access_token"]


def test_login_wrong_password(client):
    register_user(client)

    response = client.post(
        "/api/v1/auth/login",
        json={
            "identifier": "testuser",
            "password": "WrongPassword123!",
        },
    )

    assert response.status_code == 401


def test_me_without_token(client):
    response = client.get("/api/v1/auth/me")

    assert response.status_code == 401


def test_me_with_valid_token(client):
    register_user(client)

    login_response = client.post(
        "/api/v1/auth/login",
        json={
            "identifier": "testuser",
            "password": "SecureTestPassword123!",
        },
    )

    token = login_response.json()["access_token"]

    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 200
    assert response.json()["username"] == "testuser"
    assert response.json()["email"] == "test@example.com"
