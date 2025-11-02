# Usecases:
# count portfolio
# save stocks
# pin stocks
# demonstrate market top 20
# accounts

# main file is for running code by console printing
# try to run app.py to run front end version

from models.market import stock_market
from models.user import User
from storage import save_users, load_users

# --market--
market = stock_market()
market.update_prices()
market.display()

# --user interactions--

# loading
users = load_users()
user_dict = {u.username: u for u in users}

# Creating accounts or get into
username = "Rishabh"
if username not in user_dict:
    user = User(username)
    user_dict[username] = user
else:
    user = user_dict[username]


username = "Ahmed"
if username not in user_dict:
    user1 = User(username)
    user_dict[username] = user1
else:
    user1 = user_dict[username]


username = "Alexandr"
if username not in user_dict:
    user2 = User(username)
    user_dict[username] = user2
else:
    user2 = user_dict[username]


# Add stocks by Visitor
user.add_stock("AAPL", 15, market)
user.add_stock("NVDA", 15, market)

user1.add_stock("MSFT", 15, market)
user1.add_stock("GOOGL", 10, market)

user2.add_stock("CAT", 25, market)
user2.add_stock("META", 15, market)

# Pin stock
user.pin_stock("AAPL")
user.pin_stock("NVDA")

user1.pin_stock("MSFT")
user1.pin_stock("GOOGL")

user2.pin_stock("BMY")
user2.pin_stock("CSCO")
user2.pin_stock("NFLX")


# display
user.display(market)
user1.display(market)
user2.display(market)
#
# user1.show_watchlist(market)
# user1.show_portfolio()


# saving
save_users(user_dict.values())




