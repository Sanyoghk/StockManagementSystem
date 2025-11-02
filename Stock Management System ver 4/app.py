# this file for running with frontend throug flask

from flask import Flask, render_template, request, redirect, session
from models.user import User
from models.market import stock_market
from storage import load_users, save_users
import os
import matplotlib.pyplot as plt
import yfinance as yf

from visitors.pin_stock_visitor import Pin_stock_visitor

app = Flask(__name__)
app.secret_key = os.urandom(24)

users = load_users()
user_dict = {u.username: u for u in users}

market = stock_market()
market.update_prices()

def generate_stock_chart(symbol):
    filename = f"static/plots/{symbol}.png"
    if os.path.exists(filename):
        os.remove(filename)

    stock = yf.Ticker(symbol)
    data = stock.history(period="1y", interval="1h")

    if data.empty:
        return None

    plt.figure(figsize=(8, 3))
    plt.plot(data.index, data["Close"], label=symbol)
    plt.title(f"{symbol} - Last year")
    plt.xlabel("Time")
    plt.ylabel("Price ($)")
    plt.grid(True)
    plt.tight_layout()
    plt.savefig(filename)
    plt.close()

    return filename

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form["username"].strip()
        if username:
            session["username"] = username
            if username not in user_dict:
                user_dict[username] = User(username)
            return redirect("/")
    return render_template("login.html")

@app.route("/logout")
def logout():
    session.pop("username", None)
    return redirect("/login")

@app.route("/")
def index():
    username = session.get("username")
    if not username:
        return redirect("/login")

    user = user_dict.get(username)
    if not user:
        return "User not found"

    for stock in user.portfolio.stocks:
        stock.price = market.get_price(stock.symbol) or 0

    pinned_charts = {}
    for symbol in user.Pinned_stocks.pinned:
        chart_path = generate_stock_chart(symbol)
        if chart_path:
            pinned_charts[symbol] = chart_path

    return render_template("index.html", user=user, market=market, pinned_charts=pinned_charts)

@app.route("/add-stock", methods=["POST"])
def add_stock():
    username = session.get("username")
    if not username:
        return redirect("/login")

    user = user_dict.get(username)
    if not user:
        return "User not found"

    symbol = request.form["symbol"].strip()
    quantity = int(request.form["quantity"])
    user.add_stock(symbol, quantity, market)
    save_users(user_dict.values())
    return redirect("/")

@app.route("/pin-stock", methods=["POST"])
def pin_stock():
    username = session.get("username")
    if not username:
        return redirect("/login")

    user = user_dict.get(username)
    if not user:
        return "User not found"

    symbol = request.form["symbol"].strip()
    user.Pinned_stocks.accept(Pin_stock_visitor(symbol))
    save_users(user_dict.values())
    return redirect("/")


if __name__ == "__main__":
    app.run(debug=True)

