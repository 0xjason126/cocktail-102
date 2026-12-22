// 照片来自 Wikimedia Commons（维基百科条目主图），均为自由授权
// （CC0/PD/CC BY/CC BY-SA），作者与授权见 CREDITS.md；无照片的酒用原创 SVG 插画兜底。
const PHOTOS = {
 "Alexander": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Alexander_Cocktail.png",
  "author": "Bruce The Deus",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Alexander_Cocktail.png"
 },
 "Americano": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Americano_cocktail_at_Nightwood_Restaurant.jpg/960px-Americano_cocktail_at_Nightwood_Restaurant.jpg",
  "author": "Conrad and Peter",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Americano_cocktail_at_Nightwood_Restaurant.jpg"
 },
 "Angel Face": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/IBA_Cocktail_Angel_Face_%2828068833805%29.jpg/960px-IBA_Cocktail_Angel_Face_%2828068833805%29.jpg",
  "author": "Michael Styne from Averill Park, NY, USA",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:IBA_Cocktail_Angel_Face_(28068833805).jpg"
 },
 "Aviation": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Aviation_Cocktail.jpg",
  "author": "Bskinner112 at English Wikipedia",
  "license": "Public domain",
  "source": "https://commons.wikimedia.org/wiki/File:Aviation_Cocktail.jpg"
 },
 "Between the Sheets": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Between_The_Sheets_Cocktail.jpg/960px-Between_The_Sheets_Cocktail.jpg",
  "author": "Zach",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Between_The_Sheets_Cocktail.jpg"
 },
 "Boulevardier": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/VTR_Happy_Hour_-_Boulevardier.jpg/960px-VTR_Happy_Hour_-_Boulevardier.jpg",
  "author": "Edsel Little",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:VTR_Happy_Hour_-_Boulevardier.jpg"
 },
 "Brandy Crusta": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/15-09-26-RalfR-WLC-0306.jpg/960px-15-09-26-RalfR-WLC-0306.jpg",
  "author": "Ralf Roletschek",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0306.jpg"
 },
 "Casino": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Casino_Cocktail_%289120690108%29.jpg/960px-Casino_Cocktail_%289120690108%29.jpg",
  "author": "Adrian Scottow from London, England",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Casino_Cocktail_(9120690108).jpg"
 },
 "Clover Club": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/15-09-26-RalfR-WLC-0126.jpg/960px-15-09-26-RalfR-WLC-0126.jpg",
  "author": "Ralf Roletschek",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0126.jpg"
 },
 "Daiquiri": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Classic_Daiquiri_in_Cocktail_Glass.jpg/960px-Classic_Daiquiri_in_Cocktail_Glass.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Classic_Daiquiri_in_Cocktail_Glass.jpg"
 },
 "Dry Martini": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/15-09-26-RalfR-WLC-0084.jpg/960px-15-09-26-RalfR-WLC-0084.jpg",
  "author": "Ralf Roletschek",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0084.jpg"
 },
 "Gin Fizz": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Gin_Fizz_en_El_Bulli.jpg/960px-Gin_Fizz_en_El_Bulli.jpg",
  "author": "Charles Haynes",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Gin_Fizz_en_El_Bulli.jpg"
 },
 "Hanky Panky": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Hanky_Panky_cocktail.jpg/960px-Hanky_Panky_cocktail.jpg",
  "author": "Tim Sackton from Somerville, MA",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Hanky_Panky_cocktail.jpg"
 },
 "John Collins": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/IBA_Cocktail_John_Collins_%2829221732881%29.jpg/960px-IBA_Cocktail_John_Collins_%2829221732881%29.jpg",
  "author": "Michael Styne from Averill Park, NY, USA",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:IBA_Cocktail_John_Collins_(29221732881).jpg"
 },
 "Last Word": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/The_Last_Word_cocktail_raised.jpg/960px-The_Last_Word_cocktail_raised.jpg",
  "author": "Don LaVange",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:The_Last_Word_cocktail_raised.jpg"
 },
 "Manhattan": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/A_Manhattan.jpg/960px-A_Manhattan.jpg",
  "author": "Graeme Maclean from Glasgow, UK",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:A_Manhattan.jpg"
 },
 "Martinez": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Martinez_Cocktail.jpg/960px-Martinez_Cocktail.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Martinez_Cocktail.jpg"
 },
 "Mary Pickford": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Mary_Pickford_Cocktail.jpg/960px-Mary_Pickford_Cocktail.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Mary_Pickford_Cocktail.jpg"
 },
 "Monkey Gland": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Monkey_Gland_%2811677703163%29.jpg/960px-Monkey_Gland_%2811677703163%29.jpg",
  "author": "Adrian Scottow from London, England",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Monkey_Gland_(11677703163).jpg"
 },
 "Negroni": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/C%C3%B3ctel_Negroni_Campari.jpg",
  "author": "Desdealbert00",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:C%C3%B3ctel_Negroni_Campari.jpg"
 },
 "Old Fashioned": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Whiskey_Old_Fashioned1.jpg/960px-Whiskey_Old_Fashioned1.jpg",
  "author": "Erich Wagner (www.eventografie.de)",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Whiskey_Old_Fashioned1.jpg"
 },
 "Planters Punch": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Planters_Punch_2.jpg/960px-Planters_Punch_2.jpg",
  "author": "Achim Schleuning (E-Mail: comander02_de@yahoo.de)",
  "license": "CC BY-SA 3.0 de",
  "source": "https://commons.wikimedia.org/wiki/File:Planters_Punch_2.jpg"
 },
 "Porto Flip": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Porto_Flip.jpg/960px-Porto_Flip.jpg",
  "author": "Stuart Webster",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Porto_Flip.jpg"
 },
 "Remember the Maine": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Remember_the_Maine_-_Cocktail.jpg/960px-Remember_the_Maine_-_Cocktail.jpg",
  "author": "Adrian Scottow",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Remember_the_Maine_-_Cocktail.jpg"
 },
 "Rusty Nail": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Rusty_Nail_a_cocktail_by_%40tokenchick13_%2816503594826%29.jpg",
  "author": "Brian Child",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Rusty_Nail_a_cocktail_by_@tokenchick13_(16503594826).jpg"
 },
 "Sazerac": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/SazeracCocktail.jpg/960px-SazeracCocktail.jpg",
  "author": "Gtandersson",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:SazeracCocktail.jpg"
 },
 "Sidecar": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Sidecar-cocktail.jpg",
  "author": "Evan Swigart from Chicago, USA",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Sidecar-cocktail.jpg"
 },
 "Stinger": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Stinger_Cocktail.jpg/960px-Stinger_Cocktail.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Stinger_Cocktail.jpg"
 },
 "Tuxedo": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Tuxedo_No._2_cocktail.jpg/960px-Tuxedo_No._2_cocktail.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Tuxedo_No._2_cocktail.jpg"
 },
 "Vieux Carré": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Vieux_Carr%C3%A9_in_Tumbler.jpg/960px-Vieux_Carr%C3%A9_in_Tumbler.jpg",
  "author": "CocktailStevee",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Vieux_Carr%C3%A9_in_Tumbler.jpg"
 },
 "Whiskey Sour": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Whiskey_Sour.jpg/960px-Whiskey_Sour.jpg",
  "author": "Jgilgamesh",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Whiskey_Sour.jpg"
 },
 "Bellini": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Bellini_Cipriani%2C_Macaroni_Grill%2C_Dunwoody_GA.jpg/960px-Bellini_Cipriani%2C_Macaroni_Grill%2C_Dunwoody_GA.jpg",
  "author": "John Phelan",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Bellini_Cipriani,_Macaroni_Grill,_Dunwoody_GA.jpg"
 },
 "Black Russian": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Black_Russian.jpg/960px-Black_Russian.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Black_Russian.jpg"
 },
 "Bloody Mary": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Bloody_Mary_Coctail_with_celery_stalk_-_Evan_Swigart.jpg",
  "author": "Evan Swigart from Chicago, USA",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Bloody_Mary_Coctail_with_celery_stalk_-_Evan_Swigart.jpg"
 },
 "Caipirinha": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Caipirinha_with_lime.jpg/960px-Caipirinha_with_lime.jpg",
  "author": "rawpixel.com",
  "license": "CC0",
  "source": "https://commons.wikimedia.org/wiki/File:Caipirinha_with_lime.jpg"
 },
 "Champagne Cocktail": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Champagne_cocktail_-_Portal%2C_Clerkenwell%2C_London_%284356768748%29_%28cropped%29.jpg/960px-Champagne_cocktail_-_Portal%2C_Clerkenwell%2C_London_%284356768748%29_%28cropped%29.jpg",
  "author": "Ewan Munro from London, UK",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Champagne_cocktail_-_Portal,_Clerkenwell,_London_(4356768748)_(cropped).jpg"
 },
 "Cosmopolitan": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Cosmopolitan_%285076906532%29.jpg",
  "author": "TheCulinaryGeek from Chicago, USA",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Cosmopolitan_(5076906532).jpg"
 },
 "Cuba Libre": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/15-09-26-RalfR-WLC-0056.jpg/960px-15-09-26-RalfR-WLC-0056.jpg",
  "author": "Ralf Roletschek",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0056.jpg"
 },
 "French 75": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/French_75.jpg/960px-French_75.jpg",
  "author": "https://www.flickr.com/people/garyjwood/",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:French_75.jpg"
 },
 "Garibaldi": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Garibaldi_cocktail_bright.jpg/960px-Garibaldi_cocktail_bright.jpg",
  "author": "User:BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Garibaldi_cocktail_bright.jpg"
 },
 "Grasshopper": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Grasshopper_cocktail.jpg/960px-Grasshopper_cocktail.jpg",
  "author": "TexasDex",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Grasshopper_cocktail.jpg"
 },
 "Hemingway Special": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Hemingway_Daiquiri.jpg/960px-Hemingway_Daiquiri.jpg",
  "author": "Achim Schleuning (E-Mail: comander02_de@yahoo.de)",
  "license": "CC BY-SA 3.0 de",
  "source": "https://commons.wikimedia.org/wiki/File:Hemingway_Daiquiri.jpg"
 },
 "Irish Coffee": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Irish_coffee_glass.jpg/960px-Irish_coffee_glass.jpg",
  "author": "jules / stone soup",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Irish_coffee_glass.jpg"
 },
 "Kir": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Kir_cocktail.jpg/960px-Kir_cocktail.jpg",
  "author": "Stuart Webster from Southampton, England",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Kir_cocktail.jpg"
 },
 "Lemon Drop Martini": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Lemon_Drop_cocktails.jpg/960px-Lemon_Drop_cocktails.jpg",
  "author": "Schezar from New York City, USA",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Lemon_Drop_cocktails.jpg"
 },
 "Long Island Iced Tea": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/4/45/Long_Island_Iced_Teas.jpg",
  "author": "Eduardo Quagliato from Curitiba, Paraná, Brasil",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Long_Island_Iced_Teas.jpg"
 },
 "Mai-Tai": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Mai_Tai_at_Trader_Vic%27s_Emeryville.jpg/960px-Mai_Tai_at_Trader_Vic%27s_Emeryville.jpg",
  "author": "Kevdo",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Mai_Tai_at_Trader_Vic%27s_Emeryville.jpg"
 },
 "Margarita": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/MargaritaReal.jpg/960px-MargaritaReal.jpg",
  "author": "Akke Monasso",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:MargaritaReal.jpg"
 },
 "Mimosa": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Pool-side_Mimosas_at_The_Standard_Hotel.jpg/960px-Pool-side_Mimosas_at_The_Standard_Hotel.jpg",
  "author": "vxla",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Pool-side_Mimosas_at_The_Standard_Hotel.jpg"
 },
 "Mint Julep": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Mint_Julep_im_Silberbecher.jpg/960px-Mint_Julep_im_Silberbecher.jpg",
  "author": "Cocktailmarler",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Mint_Julep_im_Silberbecher.jpg"
 },
 "Mojito": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/15-09-26-RalfR-WLC-0072.jpg/960px-15-09-26-RalfR-WLC-0072.jpg",
  "author": "Ralf Roletschek",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0072.jpg"
 },
 "Moscow Mule": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Cocktail_Moscow_Mule_im_Kupferbecher_mit_Minze.jpg/960px-Cocktail_Moscow_Mule_im_Kupferbecher_mit_Minze.jpg",
  "author": "Gordito1869",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Cocktail_Moscow_Mule_im_Kupferbecher_mit_Minze.jpg"
 },
 "Pina Colada": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Pi%C3%B1a_Colada.jpg",
  "author": "User Barmix on de.wikipedia",
  "license": "Public domain",
  "source": "https://commons.wikimedia.org/wiki/File:Pi%C3%B1a_Colada.jpg"
 },
 "Pisco Sour": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Pisco_sour_20100613b.JPG/960px-Pisco_sour_20100613b.JPG",
  "author": "Dtarazona",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Pisco_sour_20100613b.JPG"
 },
 "Sea Breeze": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Cocktail_with_vodka.jpg/960px-Cocktail_with_vodka.jpg",
  "author": "Wendy from Minneapolis, MN",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Cocktail_with_vodka.jpg"
 },
 "Sex on the Beach": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Sex_On_The_Beach.jpg/960px-Sex_On_The_Beach.jpg",
  "author": "Stuart Webster from Southampton, England",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Sex_On_The_Beach.jpg"
 },
 "Singapore Sling": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Singapore_Sling_and_peanuts_at_the_Raffles_Hotel_Long_Bar_in_Singapore.jpg/960px-Singapore_Sling_and_peanuts_at_the_Raffles_Hotel_Long_Bar_in_Singapore.jpg",
  "author": "Paul2520",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Singapore_Sling_and_peanuts_at_the_Raffles_Hotel_Long_Bar_in_Singapore.jpg"
 },
 "Tequila Sunrise": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/9/97/Tequila_Sunrise_%285084102035%29.jpg",
  "author": "TheCulinaryGeek from Chicago, USA",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Tequila_Sunrise_(5084102035).jpg"
 },
 "Vesper": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/The_Vesper.png/960px-The_Vesper.png",
  "author": "Matthias Friedlein (www.augustine-bar.de)",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:The_Vesper.png"
 },
 "Zombie": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/ZombieCocktail.jpg/960px-ZombieCocktail.jpg",
  "author": "Pitel",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:ZombieCocktail.jpg"
 },
 "Bee's Knees": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Bee%27s_Knees.jpg/960px-Bee%27s_Knees.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Bee%27s_Knees.jpg"
 },
 "Bramble": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Bramble_Cocktail1.jpg/960px-Bramble_Cocktail1.jpg",
  "author": "Erich Wagner (www.eventografie.de)",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Bramble_Cocktail1.jpg"
 },
 "Canchanchara": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Canchanchara.jpg/960px-Canchanchara.jpg",
  "author": "Miriam Gómez Blanes",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Canchanchara.jpg"
 },
 "Dark 'N' Stormy": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/f/f7/DarknStormy.jpg",
  "author": "GXBltd",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:DarknStormy.jpg"
 },
 "Espresso Martini": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Bistrot_Bruno_Loubet%2C_Clerkenwell%2C_London_%284574785649%29.jpg/960px-Bistrot_Bruno_Loubet%2C_Clerkenwell%2C_London_%284574785649%29.jpg",
  "author": "Ewan Munro from London, UK",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:Bistrot_Bruno_Loubet,_Clerkenwell,_London_(4574785649).jpg"
 },
 "Fernandito": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Fernet_and_Coke_%28Fernet_con_Coca%29.jpg/960px-Fernet_and_Coke_%28Fernet_con_Coca%29.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Fernet_and_Coke_(Fernet_con_Coca).jpg"
 },
 "French Martini": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/5/55/French_Martini.jpg",
  "author": "Keithchief",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:French_Martini.jpg"
 },
 "Gin Basil Smash": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Gin_Basil_Smash.jpg/960px-Gin_Basil_Smash.jpg",
  "author": "Erich Wagner (www.eventografie.de)",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Gin_Basil_Smash.jpg"
 },
 "IBA Tiki": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/IBA_Tiki.jpg/960px-IBA_Tiki.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:IBA_Tiki.jpg"
 },
 "Illegal": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Illegal_cocktail.jpg/960px-Illegal_cocktail.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Illegal_cocktail.jpg"
 },
 "Jungle Bird": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Jungle_bird_cocktail.jpg/960px-Jungle_bird_cocktail.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Jungle_bird_cocktail.jpg"
 },
 "Missionary's Downfall": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Missionary%27s_downfall.jpg/960px-Missionary%27s_downfall.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Missionary%27s_downfall.jpg"
 },
 "Naked and Famous": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Naked_and_Famous_cocktail.jpg/960px-Naked_and_Famous_cocktail.jpg",
  "author": "Rascalisimo",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Naked_and_Famous_cocktail.jpg"
 },
 "New York Sour": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/New_York_Sour.jpg/960px-New_York_Sour.jpg",
  "author": "Erich Wagner (www.eventografie.de)",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:New_York_Sour.jpg"
 },
 "Old Cuban": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/VTR_-_The_%22Old_Cuban%22_%286038903420%29.jpg/960px-VTR_-_The_%22Old_Cuban%22_%286038903420%29.jpg",
  "author": "Edsel Little",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:VTR_-_The_%22Old_Cuban%22_(6038903420).jpg"
 },
 "Paloma": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Paloma_Cocktail2.jpg/960px-Paloma_Cocktail2.jpg",
  "author": "Erich Wagner (www.eventografie.de)",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Paloma_Cocktail2.jpg"
 },
 "Paper Plane": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Taub_Family_Outpost_-_June_11_2021_-_Sarah_Stierch_02.jpg/960px-Taub_Family_Outpost_-_June_11_2021_-_Sarah_Stierch_02.jpg",
  "author": "Missvain",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Taub_Family_Outpost_-_June_11_2021_-_Sarah_Stierch_02.jpg"
 },
 "Penicillin": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/The_Spotted_Owl_-_Penicillin.jpg/960px-The_Spotted_Owl_-_Penicillin.jpg",
  "author": "Edsel Little",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:The_Spotted_Owl_-_Penicillin.jpg"
 },
 "Porn Star Martini": {
  "url": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Pornstar_martini_cocktail_-_own_work.jpg",
  "author": "DobbAY",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Pornstar_martini_cocktail_-_own_work.jpg"
 },
 "Sherry Cobbler": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Sherry_cobbler.jpg/960px-Sherry_cobbler.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Sherry_cobbler.jpg"
 },
 "Spicy Fifty": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Spicy_Fifty.jpg/960px-Spicy_Fifty.jpg",
  "author": "BanjoZebra",
  "license": "CC BY 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Spicy_Fifty.jpg"
 },
 "Spritz": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Aperol_Spritz_aboard_Viking_Mariella.jpg/960px-Aperol_Spritz_aboard_Viking_Mariella.jpg",
  "author": "JIP",
  "license": "CC BY-SA 4.0",
  "source": "https://commons.wikimedia.org/wiki/File:Aperol_Spritz_aboard_Viking_Mariella.jpg"
 },
 "Suffering Bastard": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Suffering_Bastard_Cocktail.jpg/960px-Suffering_Bastard_Cocktail.jpg",
  "author": "Will Shenton",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Suffering_Bastard_Cocktail.jpg"
 },
 "Tommy's Margarita": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/TommysMargarita.jpg/960px-TommysMargarita.jpg",
  "author": "Rick Audet",
  "license": "CC BY 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:TommysMargarita.jpg"
 },
 "Trinidad Sour": {
  "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/VTR_-_Trinidad_Sour_%2818045674468%29.jpg/960px-VTR_-_Trinidad_Sour_%2818045674468%29.jpg",
  "author": "Edsel Little",
  "license": "CC BY-SA 2.0",
  "source": "https://commons.wikimedia.org/wiki/File:VTR_-_Trinidad_Sour_(18045674468).jpg"
 }
};
