# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: [Nov 25, 2026]
- **User story:** US1: Order type selection
- **What I asked:** How to create radio buttons for Dine-in, Take-out, and Delivery, display an error message when no 
option is selected, show an order summary, and display the delivery address field only when Delivery is selected.
- **What the AI suggested:** JavaScript using addEventListener(), querySelectorAll(), and forEach() to handle radio 
button selections. It also suggested using the hidden property to show or hide the delivery address section.
- **What I changed or rejected, and why:**  I kept my existing HTML structure and JavaScript variables. I inserted the 
suggested Step 2 code into my existing script.js instead of replacing my entire code.
- **How I tested it:** Checked that the error message appears when I click Place Order without selecting an option. 
Checked that the order summary displays the selected order type. Tested whether the delivery address appears when 
Delivery is selected and hides when Dine-in or Take-out is selected.
- **What I learned:**  I learned how the change event detects radio button selections, how forEach() applies an event 
listener to multiple radio buttons, and how the hidden property shows or hides an HTML element.

## Entry [2]: [November 26, 2026]
- **User story:** US1 - Meal Customization
- **What I asked:** I asked the AI to help organize my Build Your Own Bite ordering page by adding a header, category navigation for Noodles, Drinks, and Desserts, and the correct sections for each category.
- **What the AI suggested:** The AI suggested adding a header, using data-target attributes on the category buttons, and creating matching sections with the IDs noodles, drinks, and desserts.
- **What I changed or rejected, and why:** I kept the existing ordering functions and removed unnecessary or duplicate code to keep the project organized.
- **How I tested it:** I checked whether the category buttons were connected to their correct sections and whether the existing ordering features were still present.
- **What I learned:**  I learned that data-target connects a navigation button to a section using its ID.

## Entry 3: November 27, 2026
- **User story:** US1 — Meal Customization
- **What I asked:** I asked the AI to check my CSS and help me display the seven noodle products in a grid with three product cards in each row.
- **What the AI suggested:** The AI suggested using CSS Grid with grid-template-columns: repeat(3, 1fr) and a gap of 16px to arrange the product cards evenly.
- **What I changed or rejected, and why:** I chose to keep my existing CSS and only use the three-column grid code because I did not want unnecessary changes to my other styles.
- **How I tested it:** I checked the noodle product section to see whether the cards appeared in three columns on desktop. I also checked whether the remaining product cards moved to the next row.
- **What I learned:** I learned that grid-template-columns: repeat(3, 1fr) creates three equal-width columns, while gap: 16px; adds space between the product cards.

## Entry 4: November 30, 2026
- **User story:** US1 - Shopping Cart
- **What I asked:** I asked the AI to help me create a cart feature for my Build Your Own Bite website where customers can view their selected food items, check their quantities, and see the total price of their orders.
- **What the AI suggested:**The AI suggested using JavaScript functions to add selected products to the cart, update item quantities, calculate the total price, and display the order summary.
- **What I changed or rejected, and why:** I kept the suggested cart structure but adjusted the design to match my existing website. I also made sure that the cart displays the correct selected items and their prices.
- **How I tested it:**  I tested adding different food items to the cart and checked whether the selected products appeared correctly. I also checked if the quantity and total price updated when I added more items.
- **What I learned:** I learned how JavaScript arrays can store selected products and how functions can calculate the total price based on the items in the cart.

## Entry 5: December 3, 2026
- **User story:** US1 - Payment Method 
- **What I asked:** I asked the AI to help me add payment method options to my ordering system, allowing customers to choose between Cash on Delivery (COD), Cash(for walk-in) and Online Payment.
- **What the AI suggested:**The AI suggested using radio buttons for the payment options and JavaScript to identify the selected payment method and include it in the order summary.
- **What I changed or rejected, and why:** I kept the three payment options because they are the payment methods I wanted for my website. I also made sure that the selected payment method would appear in the order summary so customers could review their choice before placing an order.
- **How I tested it:** I selected Cash on Delivery and Online Payment separately to check whether the selected method appeared correctly in the order summary. I also checked whether the system displayed a message when no payment method was selected.
<<<<<<< HEAD
- **What I learned:** I learned how radio buttons allow users to select one payment option and how JavaScript can retrieve and display the selected value.
=======
- **What I learned:** I learned how radio buttons allow users to select one payment option and how JavaScript can retrieve and display the selected value.
>>>>>>> 6d7f98946a3f1e3475070fd219cba449ec08867c
