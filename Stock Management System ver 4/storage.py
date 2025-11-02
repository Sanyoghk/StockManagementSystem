import json
from models.user import User

def save_users(users, filename="users.json"):
    data = {user.username: user.to_dict() for user in users}
    with open(filename, "w") as f:
        json.dump(data, f, indent=4)

def load_users(filename="users.json"):
    try:
        with open(filename, "r") as f:
            data = json.load(f)
        return [User.from_dict(u) for u in data.values()]
    except FileNotFoundError:
        return []
