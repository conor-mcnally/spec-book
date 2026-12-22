// Every drink in the app. Edit this file to add or fix a drink.
//
// name:     what's shown and searched.
// emoji:    the symbol on the drink's tile: what you'd see in the glass (the garnish or the
//           one ingredient that makes it). Or  icon: "blackberry"  for a drawing from icons.js.
// color:    the tile's colour. Keep it bright enough to stand out on the dark background.
// list:     "no55" (house menu), "classic" (off-menu requests), "shot", "hot".
// glass:    the one glass it's served in. The little glass drawing comes from this
//           (coupe, martini, rocks, highball, hurricane, wine, flute, shot, mug).
// ice, garnish, method: shown on the drink's card.
// ing:      [amount, ingredient]. A number is ml; a string is shown as written ("Top", "2 dashes").
// check:    true = measures are a standard guess, not the bar's own spec yet.
//           Fix the numbers, then delete the line.
// aka:      other names people ask for it by (searchable).
// note:     an optional tip at the bottom.
//
// House rule: never more than 50 ml of alcohol in a drink. Usually 35 base + 15 modifier,
// sometimes 25/25 or 40/10; single-spirit drinks take 50. Prosecco top-ups aren't counted.

const DRINKS = [
  // ───────────────────────── No.55 house menu ─────────────────────────
  // Specs from the bar's own cheat sheet ("No:55 Cocktail Spec Sheet", Dec 2026).
  {
    name: "Apple & Elderflower Daiquiri", emoji: "🍏", color: "#7cb342", list: "no55",
    glass: "Coupe", ice: "None", garnish: "Mint leaf",
    method: "Shake & double strain",
    ing: [[25, "St-Germain"], [25, "Havana Club 3yo"], [25, "Lime"], [25, "Sugar syrup"], [50, "Apple juice"]],
  },
  {
    name: "Mango & Ginger Mule", emoji: "🥭", color: "#ffa726", list: "no55",
    glass: "Highball", ice: "Cubed", garnish: "Lime & dehydrated mango",
    method: "Shake everything but the ginger beer, then build on ginger beer",
    ing: [[50, "Absolut"], [35, "Mango purée"], [25, "Lime"], [25, "Sugar syrup"], ["2 dashes", "Angostura bitters"], ["Top", "Ginger beer"]],
  },
  {
    name: "Blackberry Bramble", icon: "blackberry", color: "#c39be0", list: "no55", aka: "Bramble",
    glass: "Rocks", ice: "Cubed", garnish: "Lemon & blackberry",
    method: "Build: muddle the blackberries first",
    ing: [["2–3", "Blackberries, muddled"], [35, "Beefeater gin"], [15, "Crème de mûre"], [25, "Lemon"], [15, "Sugar syrup"]],
  },
  {
    name: "Old Fashioned", icon: "orangeTwist", color: "#c77c32", list: "no55",
    glass: "Rocks", ice: "Cubed", garnish: "Orange peel",
    method: "Build in a mixing glass with ice, stir & strain",
    ing: [[50, "Jameson Black Barrel"], [25, "Sugar syrup"], ["2 dashes", "Angostura bitters"], ["1 dash", "Orange bitters"]],
  },
  {
    name: "Long Island Iced Tea", emoji: "🥤", color: "#a1673f", list: "no55", aka: "LIIT",
    glass: "Sling", ice: "Cubed", garnish: "Lemon wedge",
    method: "Shake & build, top with coke",
    ing: [[50, "Long Island mix"], [25, "Lemon"], [25, "Sugar syrup"], ["Top", "Coke"]],
  },
  {
    name: "Peach Gardens", emoji: "🍑", color: "#ff8a65", list: "no55", aka: "Peach Garden",
    glass: "Sling", ice: "Cubed", garnish: "Lemon wedge",
    method: "Shake & strain, top with soda",
    ing: [[25, "Beefeater gin"], [25, "Peach schnapps"], [50, "Apple juice"], [15, "Lemon"], [15, "Sugar syrup"], ["Top", "Soda"]],
  },
  {
    name: "Singapore Sling", icon: "pineappleWedge", color: "#ec407a", list: "no55",
    glass: "Sling", ice: "Cubed", garnish: "Lime wheel",
    method: "Shake & strain",
    ing: [[50, "Sling mix"], [100, "Pineapple juice"], [25, "Lime"], ["1 bar spoon", "Grenadine"], ["1 dash", "Angostura bitters"]],
  },
  {
    name: "No.55 Signature", icon: "no55", color: "#e8b04a", list: "no55",
    glass: "Highball", ice: "None", garnish: "Orange",
    method: "Shake & double strain",
    ing: [[50, "Havana Club 7yo"], [35, "Orange juice"], [15, "Egg white"], [15, "Lemon"], [15, "Pineapple syrup"], [15, "Cherry syrup"]],
  },
  {
    name: "Hazelnut Espresso Martini", emoji: "🌰", color: "#c8a27a", list: "no55",
    glass: "Coupe", ice: "None", garnish: "Coffee beans",
    method: "Shake & double strain",
    ing: [[25, "Vanilla vodka"], [25, "Frangelico"], [50, "Coffee"], [25, "Hazelnut syrup"]],
  },
  {
    name: "Parma Violet", icon: "parmaViolets", color: "#7e57c2", list: "no55",
    glass: "Coupe", ice: "None", garnish: "Crushed Parma Violets",
    method: "Reverse dry shake, then shake & double strain",
    ing: [[35, "Beefeater gin"], [15, "Crème de violette"], [25, "Egg white"], [15, "Lemon juice"], [25, "Sugar syrup"], [15, "Violet syrup"]],
  },
  {
    name: "Margarita", emoji: "🧂", color: "#c0ca33", list: "no55", check: true, aka: "Marg",
    glass: "Rocks", ice: "Cubed", garnish: "Salt rim & lime",
    method: "Shake & double strain",
    ing: [[35, "Olmeca Silver tequila"], [15, "Cointreau"], [25, "Lime"], [15, "Sugar syrup"]],
  },
  {
    name: "Passionfruit Margarita", icon: "passionFruit", color: "#fbc02d", list: "no55", aka: "Passion fruit marg",
    glass: "Rocks", ice: "Cubed", garnish: "Salt rim & dehydrated lime",
    method: "Shake & build",
    ing: [[35, "Olmeca Reposado"], [15, "Passoã"], [25, "Lime"], [15, "Sugar syrup"], [15, "Passionfruit purée"]],
  },
  {
    name: "Spicy Margarita", emoji: "🌶️", color: "#43a047", list: "no55", aka: "Spicy marg, Jalapeño margarita",
    glass: "Rocks", ice: "Cubed", garnish: "Chilli/lime & salted rim",
    method: "Muddle the jalapeño, shake & double strain",
    ing: [["1", "Jalapeño, muddled"], [35, "Olmeca Reposado"], [15, "Cointreau"], [25, "Lime"], [15, "Agave syrup"], ["1 dash", "Hot sauce"]],
  },

  // ───────────────────────── Off-menu requests ─────────────────────────
  {
    name: "Coconut Margarita", emoji: "🥥", color: "#bcaaa4", list: "classic", aka: "Coconut marg",
    glass: "Rocks", ice: "Cubed", garnish: "Toasted coconut rim and lime wheel",
    method: "Shake extra hard to break up the coconut, strain over fresh ice",
    ing: [[35, "Olmeca Silver tequila"], [15, "Cointreau"], [25, "Cream of coconut"], [25, "Fresh lime"]],
    note: "Cream of coconut is the sweet syrupy one, not coconut cream or milk. Using those? Add 10 ml sugar syrup.",
  },
  {
    name: "Espresso Martini", icon: "coffeeBeans", color: "#d7b48a", list: "classic",
    glass: "Coupe", ice: "None", garnish: "3 coffee beans",
    method: "Shake as hard as you can for 15 seconds, double strain",
    ing: [[35, "Absolut vodka"], [15, "Kahlúa"], [30, "Fresh espresso"], [10, "Sugar syrup"]],
    note: "Pull the espresso first and let it cool a minute so it doesn't melt the ice. Fresh espresso gives the best foam.",
  },
  {
    name: "Pornstar Martini", icon: "pornstar", color: "#ffb300", list: "classic", aka: "Passion fruit martini, Passionfruit martini",
    glass: "Coupe", ice: "None", garnish: "Half a passion fruit, floating",
    method: "Scoop the other half of the passion fruit into the tin, shake hard, double strain. Prosecco shot on the side",
    ing: [[35, "Absolut Vanilla"], [15, "Passoa"], [30, "Passion fruit purée"], [15, "Fresh lime"], [10, "Sugar syrup"], [50, "Prosecco (shot on the side)"]],
  },
  {
    name: "Mojito", emoji: "🌿", color: "#b9e4bb", list: "classic",
    glass: "Highball", ice: "Crushed", garnish: "Big mint sprig",
    method: "Clap the mint and drop it in with lime and sugar, add rum and crushed ice, churn, top with soda and more ice",
    ing: [[50, "Bacardi"], [25, "Fresh lime"], [20, "Sugar syrup"], ["8–10 leaves", "Mint"], ["Top", "Soda (splash)"]],
    note: "Passion fruit or mango mojito: add 25 ml purée and drop the sugar to 10 ml.",
  },
  {
    name: "Daiquiri", icon: "limeWheel", color: "#33691e", list: "classic",
    glass: "Coupe", ice: "None", garnish: "Lime wheel",
    method: "Shake hard, double strain",
    ing: [[50, "Havana Club 3yo"], [25, "Fresh lime"], [15, "Sugar syrup"]],
  },
  {
    name: "Coconut Daiquiri", emoji: "🏝️", color: "#4db6ac", list: "classic",
    glass: "Coupe", ice: "None", garnish: "Lime wheel",
    method: "Shake extra hard, double strain",
    ing: [[35, "Havana Club 3yo"], [15, "Malibu"], [25, "Fresh lime"], [20, "Cream of coconut"]],
  },
  {
    name: "Piña Colada", emoji: "🍍", color: "#ffd54f", list: "classic", aka: "Pina colada",
    glass: "Hurricane", ice: "Crushed", garnish: "Pineapple wedge and cherry",
    method: "Shake hard, strain over crushed ice",
    ing: [[35, "Bacardi"], [15, "Malibu"], [30, "Cream of coconut"], [90, "Pineapple juice"], [10, "Fresh lime"]],
  },
  {
    name: "Cosmopolitan", emoji: "🌸", color: "#f06292", list: "classic", aka: "Cosmo",
    glass: "Coupe", ice: "None", garnish: "Orange twist",
    method: "Shake, double strain",
    ing: [[35, "Absolut vodka"], [15, "Cointreau"], [30, "Cranberry juice"], [15, "Fresh lime"]],
  },
  {
    name: "French Martini", icon: "raspberry", color: "#f8bbd0", list: "classic",
    glass: "Coupe", ice: "None", garnish: "Raspberry",
    method: "Shake hard for foam, double strain",
    ing: [[35, "Absolut vodka"], [15, "Chambord"], [50, "Pineapple juice"]],
  },
  {
    name: "Martini", emoji: "🫒", color: "#90a4ae", list: "classic", aka: "Dry martini, Vodka martini, Dirty martini",
    glass: "Martini glass", ice: "None", garnish: "Olive",
    method: "Stir with ice for 30 seconds, strain into a chilled glass",
    ing: [[40, "Beefeater gin or Absolut vodka"], [10, "Dry vermouth"]],
    note: "Dirty: add 10 ml olive brine. Twist instead of olive if they ask.",
  },
  {
    name: "Negroni", icon: "orangeSlice", color: "#b71c1c", list: "classic",
    glass: "Rocks", ice: "Large cube", garnish: "Orange slice",
    method: "Stir with ice, strain over a large cube",
    ing: [[20, "Beefeater gin"], [15, "Campari"], [15, "Sweet vermouth"]],
    note: "The classic is equal parts; this keeps it to 50 ml.",
  },
  {
    name: "Aperol Spritz", emoji: "🥂", color: "#ff7043", list: "classic", aka: "Spritz",
    glass: "Wine glass", ice: "Cubed, filled", garnish: "Orange slice",
    method: "Build: prosecco first, then Aperol, then soda. Gentle stir",
    ing: [[75, "Prosecco"], [50, "Aperol"], [25, "Soda"]],
  },
  {
    name: "Hugo Spritz", emoji: "🌼", color: "#d4e157", list: "classic", aka: "Hugo",
    glass: "Wine glass", ice: "Cubed, filled", garnish: "Mint sprig and lime wheel",
    method: "Clap the mint, build over ice, gentle stir",
    ing: [[25, "Elderflower liqueur"], [100, "Prosecco"], [25, "Soda"], ["4 leaves", "Mint"]],
  },
  {
    name: "Whiskey Sour", icon: "bittersFoam", color: "#e0a030", list: "classic", aka: "Whisky sour",
    glass: "Rocks", ice: "Cubed", garnish: "Cherry",
    method: "Dry shake (no ice), then shake hard with ice, strain over fresh ice, dot bitters on the foam",
    ing: [[50, "Jameson"], [25, "Fresh lemon"], [15, "Sugar syrup"], [20, "Egg white"], ["1 dash", "Angostura bitters"]],
  },
  {
    name: "Amaretto Sour", emoji: "🍒", color: "#ff8f00", list: "classic",
    glass: "Rocks", ice: "Cubed", garnish: "Cherry",
    method: "Dry shake (no ice), then shake hard with ice, strain over fresh ice",
    ing: [[50, "Disaronno"], [25, "Fresh lemon"], [10, "Sugar syrup"], [20, "Egg white"]],
    note: "Richer version: 35 Disaronno + 15 Jameson Black Barrel.",
  },
  {
    name: "Moscow Mule", icon: "copperMug", color: "#8bc34a", list: "classic", aka: "Mule",
    glass: "Highball", ice: "Cubed", garnish: "Lime wedge",
    method: "Build over ice, top with ginger beer, stir",
    ing: [[50, "Absolut vodka"], [15, "Fresh lime"], ["Top", "Ginger beer"]],
  },
  {
    name: "Tequila Sunrise", emoji: "🌅", color: "#ff6f00", list: "classic",
    glass: "Highball", ice: "Cubed", garnish: "Orange slice and cherry",
    method: "Build tequila and OJ over ice, pour grenadine down the side to sink",
    ing: [[50, "Olmeca Silver tequila"], [100, "Orange juice"], [15, "Grenadine"]],
  },
  {
    name: "Sex on the Beach", emoji: "🏖️", color: "#ff7f50", list: "classic",
    glass: "Highball", ice: "Cubed", garnish: "Orange slice",
    method: "Shake, strain over ice",
    ing: [[35, "Absolut vodka"], [15, "Peach schnapps"], [50, "Orange juice"], [50, "Cranberry juice"]],
  },
  {
    name: "Woo Woo", icon: "cranberries", color: "#f48fb1", list: "classic",
    glass: "Highball", ice: "Cubed", garnish: "Lime wedge",
    method: "Build over ice, stir",
    ing: [[35, "Absolut vodka"], [15, "Peach schnapps"], [100, "Cranberry juice"]],
  },
  {
    name: "Blue Lagoon", emoji: "🌊", color: "#1e88e5", list: "classic",
    glass: "Highball", ice: "Cubed", garnish: "Lemon wheel",
    method: "Build over ice, top with lemonade",
    ing: [[35, "Absolut vodka"], [15, "Blue curaçao"], ["Top", "Lemonade"]],
  },
  {
    name: "White Russian", emoji: "🥛", color: "#a1887f", list: "classic", aka: "Black Russian",
    glass: "Rocks", ice: "Cubed", garnish: "None",
    method: "Build vodka and Kahlúa over ice, float the cream",
    ing: [[35, "Absolut vodka"], [15, "Kahlúa"], [25, "Single cream"]],
    note: "Black Russian: leave out the cream.",
  },
  {
    name: "Bloody Mary", emoji: "🍅", color: "#d32f2f", list: "classic",
    glass: "Highball", ice: "Cubed", garnish: "Celery stick",
    method: "Roll between two tins (don't shake), strain over ice",
    ing: [[50, "Absolut vodka"], [120, "Tomato juice"], [10, "Fresh lemon"], ["4 dashes", "Worcestershire sauce"], ["2 dashes", "Tabasco"], ["Pinch", "Salt and black pepper"]],
  },

  // ───────────────────────── Shots ─────────────────────────
  {
    name: "Baby Guinness", icon: "miniStout", color: "#a1887f", list: "shot",
    glass: "Shot glass", ice: "None", garnish: "None",
    method: "Kahlúa in, then layer Baileys slowly over the back of a bar spoon",
    ing: [[20, "Kahlúa"], [5, "Baileys (layered)"]],
  },
  {
    name: "B-52", icon: "b52", color: "#78909c", list: "shot", aka: "B52",
    glass: "Shot glass", ice: "None", garnish: "None",
    method: "Layer in order over a bar spoon",
    ing: [[10, "Kahlúa"], [10, "Baileys"], [10, "Grand Marnier"]],
  },
  {
    name: "Jägerbomb", emoji: "🦌", color: "#2e7d32", list: "shot", aka: "Jagerbomb, Jager bomb",
    glass: "Shot glass", ice: "None", garnish: "None",
    method: "Pour Red Bull into a rocks glass, drop the shot in",
    ing: [[25, "Jägermeister"], ["½ can", "Red Bull"]],
  },
  {
    name: "Green Tea Shot", emoji: "🍵", color: "#7cb342", list: "shot", aka: "Irish green tea",
    glass: "Shot glass", ice: "None", garnish: "None",
    method: "Shake with ice, strain, tiny splash of soda on top",
    ing: [[10, "Jameson"], [10, "Peach schnapps"], [10, "Sour mix (lemon + sugar)"], ["Splash", "Soda"]],
  },

  // ───────────────────────── Hot ─────────────────────────
  {
    name: "Irish Coffee", emoji: "☕", color: "#43a047", list: "hot",
    glass: "Irish coffee glass", ice: "None", garnish: "Pinch of grated nutmeg",
    method: "Warm the glass, add whiskey and sugar, top with hot coffee, float lightly whipped cream over a spoon",
    ing: [[35, "Jameson"], [15, "Brown sugar syrup"], [90, "Hot filter coffee"], [30, "Lightly whipped double cream"]],
    note: "Whip the cream until it just thickens; it should pour, not hold peaks.",
  },
  {
    name: "Hot Toddy", icon: "cloveLemon", color: "#ff8f00", list: "hot",
    glass: "Mug", ice: "None", garnish: "Lemon wheel studded with cloves",
    method: "Build in a warmed glass, stir",
    ing: [[50, "Jameson"], [15, "Honey"], [10, "Fresh lemon"], [100, "Hot water"]],
  },
  {
    name: "Baileys Hot Chocolate", emoji: "🍫", color: "#8d6e63", list: "hot",
    glass: "Mug", ice: "None", garnish: "Whipped cream and grated chocolate",
    method: "Make the hot chocolate, stir in the Baileys, top with cream",
    ing: [[50, "Baileys"], [150, "Hot chocolate"], ["Top", "Whipped cream"]],
  },
];
