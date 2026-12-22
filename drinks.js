// Every drink in the app. Edit this file to add or fix a drink.
//
// list:    "no55" (house menu), "classic" (off-menu requests), "shot", "hot"
// ing:     [amount, ingredient]. A number is ml; a string is shown as written ("Top", "2 dashes").
// check:   true = measures are a standard guess, not the bar's own spec yet.
//          Fix the numbers, then delete the line.
// aka:     other names people ask for it by (searchable).
// color:   the drink's colour, used to fill the little glass icon.
// foam:    optional colour for a top layer (egg-white foam, espresso crema, cream, a float).
//          The glass shape comes from the "glass" field (the first glass named wins).

const DRINKS = [
  // ───────────────────────── No.55 house menu (from the Dec 26 drinks list) ─────────────────────────
  {
    name: "Apple & Elderflower Daiquiri", color: "#d9d98a", list: "no55", base: "Rum", check: true,
    glass: "Coupe", ice: "None", method: "Shake hard, double strain",
    ing: [[50, "Havana Club 3yo"], [15, "Elderflower liqueur"], [35, "Apple juice"], [20, "Fresh lime"], [10, "Sugar syrup"]],
    garnish: "Thin apple fan",
  },
  {
    name: "Mango & Ginger Mule", color: "#f2a93b", list: "no55", base: "Vodka", check: true,
    glass: "Highball or copper mug", ice: "Cubed", method: "Shake everything but the ginger beer, strain over ice, top with ginger beer",
    ing: [[50, "Absolut vodka"], [25, "Mango purée"], [15, "Fresh lime"], [10, "Sugar syrup"], ["2 dashes", "Angostura bitters"], ["Top", "Ginger beer"]],
    garnish: "Lime wedge, mint sprig",
  },
  {
    name: "Blackberry Bramble", color: "#6b2347", list: "no55", base: "Gin", check: true, aka: "Bramble",
    glass: "Rocks", ice: "Crushed", method: "Shake gin, lemon and sugar, strain over crushed ice, drizzle the mûre over the top so it bleeds down",
    ing: [[50, "Beefeater gin"], [25, "Fresh lemon"], [15, "Sugar syrup"], [15, "Crème de mûre (drizzle last)"]],
    garnish: "2 blackberries, lemon slice",
  },
  {
    name: "Old Fashioned", color: "#b8621b", list: "no55", base: "Whiskey", check: true,
    glass: "Rocks", ice: "Large cube", method: "Stir with ice for 30 seconds, strain over a large cube",
    ing: [[50, "Jameson Black Barrel"], [10, "Sugar syrup"], ["3 dashes", "Angostura bitters"]],
    garnish: "Orange twist, expressed",
  },
  {
    name: "Long Island Iced Tea", color: "#8a4b22", list: "no55", base: "Mixed", check: true, aka: "LIIT",
    glass: "Highball", ice: "Cubed", method: "Build spirits, lemon and sugar over ice, stir, top with coke",
    ing: [[15, "Absolut vodka"], [15, "Beefeater gin"], [15, "Bacardi"], [15, "Olmeca tequila"], [15, "Cointreau"], [25, "Fresh lemon"], [10, "Sugar syrup"], ["Top", "Coke (splash)"]],
    garnish: "Lemon wedge",
  },
  {
    name: "Peach Garden", color: "#f5a77a", list: "no55", base: "Gin", check: true,
    glass: "Highball", ice: "Cubed", method: "Shake everything but the soda, strain over ice, top with soda, drop grenadine down the side",
    ing: [[50, "Beefeater gin"], [15, "Peach schnapps"], [50, "Apple juice"], [15, "Fresh lemon"], [10, "Sugar syrup"], [5, "Grenadine"], ["Top", "Soda"]],
    garnish: "Peach or apple slice",
  },
  {
    name: "Singapore Sling", color: "#e0607a", foam: "#f3c6c9", list: "no55", base: "Gin", check: true,
    glass: "Hurricane or highball", ice: "Cubed", method: "Shake hard, strain over fresh ice",
    ing: [[30, "Beefeater gin"], [15, "Cherry Heering"], [7.5, "Cointreau"], [7.5, "Bénédictine"], [120, "Pineapple juice"], [15, "Fresh lime"], [10, "Grenadine"]],
    garnish: "Pineapple wedge, cherry",
  },
  {
    name: "No.55 Signature", color: "#e8823a", foam: "#f6e7d2", list: "no55", base: "Rum", check: true,
    glass: "Coupe", ice: "None", method: "Dry shake (no ice), then shake hard with ice, double strain",
    ing: [[50, "Havana Club 7yo"], [25, "Orange juice"], [25, "Pineapple juice"], [15, "Fresh lemon"], [15, "Cherry syrup"], [20, "Egg white"]],
    garnish: "Cherry on a pick",
  },
  {
    name: "Hazelnut Espresso Martini", color: "#3b2416", foam: "#c8a27a", list: "no55", base: "Vodka", check: true,
    glass: "Coupe", ice: "None", method: "Shake as hard as you can, double strain",
    ing: [[40, "Absolut Vanilla"], [20, "Frangelico"], [10, "Hazelnut syrup"], [30, "Fresh espresso"]],
    garnish: "3 coffee beans",
  },
  {
    name: "Parma Violet", color: "#b79ad8", foam: "#eee5f5", list: "no55", base: "Gin", check: true,
    glass: "Coupe", ice: "None", method: "Dry shake (no ice), then shake hard with ice, double strain",
    ing: [[50, "Beefeater gin"], [20, "Crème de violette"], [25, "Fresh lemon"], [10, "Sugar syrup"], [20, "Egg white"]],
    garnish: "Parma Violet sweets or an edible flower",
  },
  {
    name: "Margarita", color: "#dfe6a6", list: "no55", base: "Tequila", check: true,
    glass: "Coupe or rocks", ice: "None, or cubed in a rocks glass", method: "Shake hard, strain",
    ing: [[50, "Olmeca Silver tequila"], [25, "Cointreau"], [25, "Fresh lime"], [10, "Sugar syrup"]],
    garnish: "Half salt rim, lime wheel",
  },
  {
    name: "Passionfruit Margarita", color: "#f2c230", list: "no55", base: "Tequila", check: true,
    glass: "Rocks", ice: "Cubed", method: "Shake hard, strain over fresh ice",
    ing: [[40, "Olmeca Reposado tequila"], [20, "Passoa"], [25, "Passion fruit purée"], [20, "Fresh lime"], [10, "Sugar syrup"]],
    garnish: "Half a passion fruit",
  },
  {
    name: "Spicy Margarita", color: "#c9d96a", list: "no55", base: "Tequila", check: true, aka: "Spicy Marg, Jalapeño Margarita",
    glass: "Rocks", ice: "Cubed", method: "Muddle jalapeño in the tin, add the rest, shake hard, double strain over ice",
    ing: [["2–3 slices", "Jalapeño"], [50, "Olmeca Reposado tequila"], [15, "Cointreau"], [25, "Fresh lime"], [15, "Agave syrup"]],
    garnish: "Jalapeño slice, optional Tajín or salt rim",
  },

  // ───────────────────────── Off-menu requests ─────────────────────────
  {
    name: "Coconut Margarita", color: "#ece6d6", list: "classic", base: "Tequila",
    glass: "Rocks", ice: "Cubed", method: "Shake extra hard to break up the coconut, strain over fresh ice",
    ing: [[50, "Tequila"], [15, "Cointreau"], [25, "Cream of coconut (Coco López)"], [25, "Fresh lime"]],
    garnish: "Toasted coconut or salt rim, lime wheel",
    note: "Cream of coconut is the sweet syrupy one, not coconut cream or milk. Using those? Add 10 ml sugar syrup.",
  },
  {
    name: "Tommy's Margarita", color: "#e3dc9a", list: "classic", base: "Tequila", aka: "Tommys",
    glass: "Rocks", ice: "Cubed", method: "Shake, strain over fresh ice",
    ing: [[50, "Tequila (reposado is nice)"], [25, "Fresh lime"], [15, "Agave syrup"]],
    garnish: "Lime wheel, optional salt rim",
  },
  {
    name: "Frozen Margarita", color: "#d6ef9e", list: "classic", base: "Tequila",
    glass: "Margarita or coupe", ice: "Blended", method: "Blend with a scoop of ice until smooth",
    ing: [[50, "Tequila"], [25, "Cointreau"], [25, "Fresh lime"], [20, "Sugar syrup"], ["1 scoop", "Ice"]],
    garnish: "Salt rim, lime wheel",
    note: "Flavoured: add 30 ml purée (strawberry, mango, passion fruit) and drop the sugar to 10 ml.",
  },
  {
    name: "Espresso Martini", color: "#2e1c12", foam: "#b88a5e", list: "classic", base: "Vodka", aka: "Espresso Martini Classic",
    glass: "Coupe", ice: "None", method: "Shake as hard as you can for 15 seconds, double strain",
    ing: [[50, "Vodka"], [25, "Coffee liqueur (Kahlúa)"], [30, "Fresh espresso"], [10, "Sugar syrup (optional)"]],
    garnish: "3 coffee beans",
    note: "Pull the espresso first and let it cool a minute, so it doesn't melt the ice. Hot, fresh espresso gives the best foam.",
  },
  {
    name: "Pornstar Martini", color: "#f4b733", foam: "#f7e2a6", list: "classic", base: "Vodka", aka: "Passion Fruit Martini, Passionfruit Martini",
    glass: "Coupe", ice: "None", method: "Scoop half the passion fruit into the tin, shake hard, double strain. Prosecco on the side",
    ing: [[40, "Vanilla vodka"], [15, "Passoa"], [30, "Passion fruit purée"], [15, "Fresh lime"], [10, "Vanilla syrup"], ["½", "Passion fruit"], [50, "Prosecco (shot on the side)"]],
    garnish: "Other half of the passion fruit, floating",
  },
  {
    name: "Mojito", color: "#cfe8c0", list: "classic", base: "Rum",
    glass: "Highball", ice: "Crushed", method: "Clap the mint and drop it in with lime and sugar, add rum and crushed ice, churn, top with soda and more ice",
    ing: [[50, "White rum"], [25, "Fresh lime"], [20, "Sugar syrup"], ["8–10 leaves", "Mint"], ["Top", "Soda (splash)"]],
    garnish: "Big mint sprig, lime wedge",
    note: "Strawberry/passion fruit mojito: add 25 ml purée and drop the sugar to 10 ml.",
  },
  {
    name: "Daiquiri", color: "#e8ecc0", list: "classic", base: "Rum",
    glass: "Coupe", ice: "None", method: "Shake hard, double strain",
    ing: [[50, "White rum"], [25, "Fresh lime"], [15, "Sugar syrup"]],
    garnish: "Lime wheel",
  },
  {
    name: "Strawberry Daiquiri", color: "#e0334a", list: "classic", base: "Rum", aka: "Frozen Strawberry Daiquiri",
    glass: "Coupe, or hurricane if frozen", ice: "None, or blended", method: "Shake and double strain, or blend with a scoop of ice for frozen",
    ing: [[50, "White rum"], [40, "Strawberry purée (or 4 strawberries)"], [20, "Fresh lime"], [15, "Sugar syrup"]],
    garnish: "Strawberry on the rim",
  },
  {
    name: "Coconut Daiquiri", color: "#efeadc", list: "classic", base: "Rum",
    glass: "Coupe", ice: "None", method: "Shake extra hard, double strain",
    ing: [[35, "White rum"], [15, "Coconut rum (Malibu)"], [25, "Fresh lime"], [20, "Cream of coconut"]],
    garnish: "Lime wheel or toasted coconut",
  },
  {
    name: "Piña Colada", color: "#f6ecc4", list: "classic", base: "Rum", aka: "Pina Colada",
    glass: "Hurricane", ice: "Crushed, or blended", method: "Shake hard and strain over crushed ice, or blend with a scoop of ice",
    ing: [[50, "White rum"], [30, "Cream of coconut"], [90, "Pineapple juice"], [10, "Fresh lime"]],
    garnish: "Pineapple wedge, cherry",
  },
  {
    name: "Mai Tai", color: "#c96a2a", list: "classic", base: "Rum",
    glass: "Rocks", ice: "Crushed", method: "Shake, strain over crushed ice",
    ing: [[50, "Aged rum"], [15, "Orange curaçao or Cointreau"], [15, "Orgeat"], [25, "Fresh lime"]],
    garnish: "Mint sprig, spent lime shell",
  },
  {
    name: "Cosmopolitan", color: "#e85a7a", list: "classic", base: "Vodka", aka: "Cosmo",
    glass: "Martini or coupe", ice: "None", method: "Shake, double strain",
    ing: [[40, "Citrus vodka"], [15, "Cointreau"], [30, "Cranberry juice"], [15, "Fresh lime"]],
    garnish: "Orange twist (flamed if you're showing off)",
  },
  {
    name: "French Martini", color: "#e0456b", foam: "#f5c3cf", list: "classic", base: "Vodka",
    glass: "Coupe", ice: "None", method: "Shake hard for foam, double strain",
    ing: [[40, "Vodka"], [15, "Chambord"], [50, "Pineapple juice"]],
    garnish: "Raspberry or lemon twist",
  },
  {
    name: "Martini", color: "#e8eef0", list: "classic", base: "Gin", aka: "Dry Martini, Vodka Martini, Dirty Martini",
    glass: "Martini or Nick & Nora, chilled", ice: "None", method: "Stir with ice for 30 seconds, strain",
    ing: [[60, "Gin or vodka"], [10, "Dry vermouth"]],
    garnish: "Olive or lemon twist",
    note: "Dirty: add 10 ml olive brine, garnish with olives. Wet: 20 ml vermouth. Bone dry: rinse the glass with vermouth.",
  },
  {
    name: "Negroni", color: "#c2241f", list: "classic", base: "Gin",
    glass: "Rocks", ice: "Large cube", method: "Stir with ice, strain over a large cube",
    ing: [[25, "Gin"], [25, "Campari"], [25, "Sweet vermouth"]],
    garnish: "Orange slice or twist",
    note: "Negroni Sbagliato: swap the gin for prosecco, build over ice.",
  },
  {
    name: "Aperol Spritz", color: "#f0702a", list: "classic", base: "Wine",
    glass: "Large wine glass", ice: "Cubed, filled", method: "Build: prosecco first, then Aperol, then soda. Gentle stir",
    ing: [[75, "Prosecco"], [50, "Aperol"], [25, "Soda"]],
    garnish: "Orange slice",
  },
  {
    name: "Hugo Spritz", color: "#e6efb0", list: "classic", base: "Wine", aka: "Hugo",
    glass: "Large wine glass", ice: "Cubed, filled", method: "Clap the mint, build over ice, gentle stir",
    ing: [[25, "Elderflower liqueur"], [100, "Prosecco"], [25, "Soda"], ["4 leaves", "Mint"]],
    garnish: "Mint sprig, lime wheel",
  },
  {
    name: "Whiskey Sour", color: "#e2a63a", foam: "#f6efe0", list: "classic", base: "Whiskey", aka: "Whisky Sour",
    glass: "Rocks", ice: "Cubed", method: "Dry shake (no ice), then shake hard with ice, strain over fresh ice",
    ing: [[50, "Whiskey (bourbon or Irish)"], [25, "Fresh lemon"], [15, "Sugar syrup"], [20, "Egg white"], ["1 dash", "Angostura bitters"]],
    garnish: "Bitters dotted on the foam, cherry",
  },
  {
    name: "Amaretto Sour", color: "#e9a245", foam: "#f6efe0", list: "classic", base: "Liqueur",
    glass: "Rocks", ice: "Cubed", method: "Dry shake (no ice), then shake hard with ice, strain over fresh ice",
    ing: [[50, "Disaronno"], [25, "Fresh lemon"], [10, "Sugar syrup"], [20, "Egg white"]],
    garnish: "Cherry, lemon wheel",
    note: "Better version: 35 Disaronno + 15 bourbon.",
  },
  {
    name: "Pisco Sour", color: "#efe9c8", foam: "#ffffff", list: "classic", base: "Brandy",
    glass: "Coupe", ice: "None", method: "Dry shake, then shake with ice, double strain",
    ing: [[50, "Pisco"], [25, "Fresh lime"], [15, "Sugar syrup"], [20, "Egg white"]],
    garnish: "3 drops Angostura on the foam",
  },
  {
    name: "Clover Club", color: "#e9738a", foam: "#f8dbe2", list: "classic", base: "Gin",
    glass: "Coupe", ice: "None", method: "Dry shake, then shake with ice, double strain",
    ing: [[50, "Gin"], [20, "Fresh lemon"], [15, "Raspberry syrup (or 4 raspberries + 10 sugar)"], [20, "Egg white"]],
    garnish: "Raspberry",
  },
  {
    name: "Tom Collins", color: "#eef0dc", list: "classic", base: "Gin",
    glass: "Highball", ice: "Cubed", method: "Shake gin, lemon and sugar, strain over ice, top with soda",
    ing: [[50, "Gin"], [25, "Fresh lemon"], [15, "Sugar syrup"], ["Top", "Soda"]],
    garnish: "Lemon wheel, cherry",
  },
  {
    name: "French 75", color: "#f3e6a3", list: "classic", base: "Gin",
    glass: "Flute", ice: "None", method: "Shake gin, lemon and sugar, strain into the flute, top with fizz",
    ing: [[25, "Gin"], [15, "Fresh lemon"], [10, "Sugar syrup"], ["Top", "Champagne or prosecco"]],
    garnish: "Lemon twist",
  },
  {
    name: "Gimlet", color: "#dbe7a8", list: "classic", base: "Gin",
    glass: "Coupe", ice: "None", method: "Shake, double strain",
    ing: [[50, "Gin"], [20, "Fresh lime"], [15, "Sugar syrup"]],
    garnish: "Lime wheel",
    note: "Old school: 50 gin + 25 Rose's lime cordial, stirred.",
  },
  {
    name: "Moscow Mule", color: "#e6d7a0", list: "classic", base: "Vodka", aka: "Mule",
    glass: "Copper mug or highball", ice: "Cubed", method: "Build over ice, top with ginger beer, stir",
    ing: [[50, "Vodka"], [15, "Fresh lime"], ["Top", "Ginger beer"]],
    garnish: "Lime wedge, mint sprig",
  },
  {
    name: "Dark 'n' Stormy", color: "#c9a060", foam: "#3a2112", list: "classic", base: "Rum", aka: "Dark and Stormy",
    glass: "Highball", ice: "Cubed", method: "Ginger beer over ice, float the rum on top",
    ing: [[50, "Dark rum (Goslings)"], [10, "Fresh lime"], ["Top", "Ginger beer"]],
    garnish: "Lime wedge",
  },
  {
    name: "Paloma", color: "#f4b5a8", list: "classic", base: "Tequila",
    glass: "Highball", ice: "Cubed", method: "Build over ice, top with grapefruit soda, stir",
    ing: [[50, "Tequila"], [15, "Fresh lime"], ["Pinch", "Salt"], ["Top", "Pink grapefruit soda"]],
    garnish: "Grapefruit wedge, optional salt rim",
  },
  {
    name: "Tequila Sunrise", color: "#f39a2a", list: "classic", base: "Tequila",
    glass: "Highball", ice: "Cubed", method: "Build tequila and OJ over ice, pour grenadine down the side to sink",
    ing: [[50, "Tequila"], [100, "Orange juice"], [15, "Grenadine"]],
    garnish: "Orange slice, cherry",
  },
  {
    name: "Caipirinha", color: "#e4ecc4", list: "classic", base: "Cachaça",
    glass: "Rocks", ice: "Crushed", method: "Muddle lime and sugar in the glass, add cachaça and crushed ice, churn",
    ing: [["½ lime, in wedges", "Lime"], [15, "Sugar syrup (or 2 tsp sugar)"], [50, "Cachaça"]],
    garnish: "None needed",
  },
  {
    name: "Cuba Libre", color: "#4a2412", list: "classic", base: "Rum", aka: "Rum and Coke",
    glass: "Highball", ice: "Cubed", method: "Squeeze the lime wedges in, build over ice, top with coke",
    ing: [[50, "Rum"], ["2 wedges", "Lime"], ["Top", "Coke"]],
    garnish: "Lime wedge",
  },
  {
    name: "Manhattan", color: "#8b2a1a", list: "classic", base: "Whiskey",
    glass: "Coupe or Nick & Nora", ice: "None", method: "Stir with ice for 30 seconds, strain",
    ing: [[50, "Rye or bourbon"], [25, "Sweet vermouth"], ["2 dashes", "Angostura bitters"]],
    garnish: "Cherry",
  },
  {
    name: "Penicillin", color: "#d9a24a", list: "classic", base: "Whiskey",
    glass: "Rocks", ice: "Large cube", method: "Shake, strain over a large cube, float the Islay on top",
    ing: [[50, "Blended Scotch"], [25, "Fresh lemon"], [20, "Honey-ginger syrup"], [7.5, "Islay Scotch (float)"]],
    garnish: "Candied ginger",
  },
  {
    name: "Paper Plane", color: "#e8803a", list: "classic", base: "Whiskey",
    glass: "Coupe", ice: "None", method: "Shake, double strain",
    ing: [[22.5, "Bourbon"], [22.5, "Aperol"], [22.5, "Amaro Nonino"], [22.5, "Fresh lemon"]],
    garnish: "None",
  },
  {
    name: "Sidecar", color: "#d98f3a", list: "classic", base: "Brandy",
    glass: "Coupe", ice: "None", method: "Shake, double strain",
    ing: [[50, "Cognac"], [20, "Cointreau"], [20, "Fresh lemon"]],
    garnish: "Orange twist, optional sugar rim",
  },
  {
    name: "White Russian", color: "#5a3a22", foam: "#f4ead9", list: "classic", base: "Vodka", aka: "Black Russian",
    glass: "Rocks", ice: "Cubed", method: "Build vodka and Kahlúa over ice, float the cream",
    ing: [[50, "Vodka"], [25, "Kahlúa"], [25, "Single cream"]],
    garnish: "None",
    note: "Black Russian: leave out the cream.",
  },
  {
    name: "Bloody Mary", color: "#b0201b", list: "classic", base: "Vodka",
    glass: "Highball", ice: "Cubed", method: "Roll between two tins (don't shake), strain over ice",
    ing: [[50, "Vodka"], [120, "Tomato juice"], [10, "Fresh lemon"], ["4 dashes", "Worcestershire sauce"], ["2 dashes", "Tabasco"], ["Pinch", "Salt and black pepper"]],
    garnish: "Celery stick, lemon wedge",
  },
  {
    name: "Sex on the Beach", color: "#ef6a3a", list: "classic", base: "Vodka",
    glass: "Highball", ice: "Cubed", method: "Shake, strain over ice",
    ing: [[40, "Vodka"], [20, "Peach schnapps"], [50, "Orange juice"], [50, "Cranberry juice"]],
    garnish: "Orange slice",
  },
  {
    name: "Woo Woo", color: "#d83a4a", list: "classic", base: "Vodka",
    glass: "Highball", ice: "Cubed", method: "Build over ice, stir",
    ing: [[40, "Vodka"], [20, "Peach schnapps"], [100, "Cranberry juice"]],
    garnish: "Lime wedge",
  },
  {
    name: "Blue Lagoon", color: "#2f8fe0", list: "classic", base: "Vodka",
    glass: "Highball", ice: "Cubed", method: "Build over ice, top with lemonade",
    ing: [[40, "Vodka"], [20, "Blue curaçao"], ["Top", "Lemonade"]],
    garnish: "Lemon wheel, cherry",
  },
  {
    name: "Bellini", color: "#f6c79a", list: "classic", base: "Wine",
    glass: "Flute", ice: "None", method: "Purée in first, top slowly with prosecco, gentle stir",
    ing: [[30, "Peach purée"], ["Top", "Prosecco"]],
    garnish: "None",
  },
  {
    name: "Kir Royale", color: "#a8325a", list: "classic", base: "Wine",
    glass: "Flute", ice: "None", method: "Cassis in first, top with fizz",
    ing: [[15, "Crème de cassis"], ["Top", "Champagne or prosecco"]],
    garnish: "Blackberry or raspberry",
  },

  // ───────────────────────── Shots ─────────────────────────
  {
    name: "Baby Guinness", color: "#1e120a", foam: "#f1e4cc", list: "shot", base: "Liqueur",
    glass: "Shot", ice: "None", method: "Kahlúa in, then layer Baileys slowly over the back of a bar spoon",
    ing: [[20, "Kahlúa"], [5, "Baileys (layered)"]],
    garnish: "None",
  },
  {
    name: "B-52", color: "#3a2412", foam: "#d9b98a", list: "shot", base: "Liqueur", aka: "B52",
    glass: "Shot", ice: "None", method: "Layer in order over a bar spoon",
    ing: [[10, "Kahlúa"], [10, "Baileys"], [10, "Grand Marnier"]],
    garnish: "None",
  },
  {
    name: "Jägerbomb", color: "#e0b43a", foam: "#5a2e10", list: "shot", base: "Liqueur", aka: "Jagerbomb, Jager bomb",
    glass: "Shot dropped into a rocks glass", ice: "None", method: "Pour Red Bull into the glass, drop the shot in",
    ing: [[25, "Jägermeister"], ["½ can", "Red Bull"]],
    garnish: "None",
  },
  {
    name: "Pornstar Shot", color: "#f4b733", list: "shot", base: "Vodka", aka: "Passion Fruit Shot",
    glass: "Shot", ice: "None", method: "Shake with ice, strain",
    ing: [[15, "Vanilla vodka"], [10, "Passoa"], [10, "Passion fruit purée"], [5, "Fresh lime"]],
    garnish: "None",
  },
  {
    name: "Green Tea Shot", color: "#c9d24a", list: "shot", base: "Whiskey", aka: "Irish Green Tea",
    glass: "Shot", ice: "None", method: "Shake with ice, strain, tiny splash of soda on top",
    ing: [[10, "Jameson"], [10, "Peach schnapps"], [10, "Sour mix (lemon + sugar)"], ["Splash", "Soda"]],
    garnish: "None",
  },

  // ───────────────────────── Hot ─────────────────────────
  {
    name: "Irish Coffee", color: "#2e1c12", foam: "#f4ead9", list: "hot", base: "Whiskey",
    glass: "Irish coffee glass, warmed", ice: "None", method: "Warm the glass, add whiskey and sugar, top with hot coffee, float lightly whipped cream over a spoon",
    ing: [[35, "Jameson"], [15, "Brown sugar syrup"], [90, "Hot filter coffee"], [30, "Lightly whipped double cream"]],
    garnish: "Pinch of grated nutmeg (optional)",
    note: "Whip the cream until it just thickens; it should pour, not hold peaks.",
  },
  {
    name: "Hot Toddy", color: "#d9a24a", list: "hot", base: "Whiskey",
    glass: "Mug or toddy glass", ice: "None", method: "Build in a warmed glass, stir",
    ing: [[50, "Whiskey"], [15, "Honey"], [10, "Fresh lemon"], [100, "Hot water"]],
    garnish: "Lemon wheel studded with cloves, cinnamon stick",
  },
  {
    name: "Baileys Hot Chocolate", color: "#6b4226", foam: "#f8f1e6", list: "hot", base: "Liqueur",
    glass: "Mug", ice: "None", method: "Make the hot chocolate, stir in Baileys, top with cream",
    ing: [[50, "Baileys"], [150, "Hot chocolate"], ["Top", "Whipped cream"]],
    garnish: "Grated chocolate",
  },
];
