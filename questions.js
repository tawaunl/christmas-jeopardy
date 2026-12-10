// Christmas Jeopardy question bank.
//
// How to add questions:
//   - Add an object to a category's "clues" list: { value: 100-600, clue: "...", answer: "..." }.
//   - Write the clue as a statement and the answer as a question ("What is ...?").
//   - Add a whole new category by copying a category block.
//   - Every category needs at least one clue at each value (100, 200, 300, 400, 500, 600).
//     More clues per value means more rounds before anything repeats.
//   - Run `python3 tools/validate_bank.py` to check the file after editing.

window.QUESTION_BANK = {
  values: [100, 200, 300, 400, 500, 600],

  categories: [
    {
      name: "Christmas Movies",
      clues: [
        { value: 100, clue: "In \"Home Alone,\" this 8-year-old is accidentally left behind when his family flies to Paris.", answer: "Who is Kevin McCallister?" },
        { value: 100, clue: "Will Ferrell plays Buddy, a human raised by elves at the North Pole, in this 2003 comedy.", answer: "What is \"Elf\"?" },
        { value: 100, clue: "Tim Allen accidentally becomes Santa after a fall from a roof in this 1994 movie.", answer: "What is \"The Santa Clause\"?" },
        { value: 200, clue: "Ralphie spends this 1983 movie begging for a Red Ryder BB gun.", answer: "What is \"A Christmas Story\"?" },
        { value: 200, clue: "In this 1989 comedy, Clark Griswold covers his house in 25,000 twinkle lights.", answer: "What is \"National Lampoon's Christmas Vacation\"?" },
        { value: 200, clue: "Tom Hanks voices the conductor in this 2004 animated film about a train to the North Pole.", answer: "What is \"The Polar Express\"?" },
        { value: 300, clue: "In \"It's a Wonderful Life,\" an angel named Clarence shows this man what his town would be like without him.", answer: "Who is George Bailey?" },
        { value: 300, clue: "In \"Home Alone 2: Lost in New York,\" Kevin checks into this famous hotel.", answer: "What is the Plaza Hotel?" },
        { value: 300, clue: "Ice Cube and Mike Epps get robbed by a thief dressed as Santa in this 2002 sequel.", answer: "What is \"Friday After Next\"?" },
        { value: 400, clue: "In \"Miracle on 34th Street,\" the department store Santa insists this is his real name.", answer: "Who is Kris Kringle?" },
        { value: 400, clue: "Loretta Devine plays the head of the Whitfield family in this 2007 movie named after a Donny Hathaway song.", answer: "What is \"This Christmas\"?" },
        { value: 400, clue: "Denzel Washington plays an angel named Dudley opposite Whitney Houston in this 1996 film.", answer: "What is \"The Preacher's Wife\"?" },
        { value: 500, clue: "Danny Glover, Gabrielle Union, and Mo'Nique star in this 2016 film about a family's first Christmas after Mom passes.", answer: "What is \"Almost Christmas\"?" },
        { value: 500, clue: "In \"Elf,\" Buddy says the four main food groups are candy, candy canes, candy corn, and this.", answer: "What is syrup?" },
        { value: 500, clue: "Bill Murray plays a cold TV executive visited by three ghosts in this 1988 comedy.", answer: "What is \"Scrooged\"?" },
        { value: 600, clue: "In \"Die Hard,\" John McClane fights off thieves at a Christmas party in this fictional Los Angeles skyscraper.", answer: "What is Nakatomi Plaza?" },
        { value: 600, clue: "Forest Whitaker plays toymaker Jeronicus Jangle in this 2020 Netflix musical.", answer: "What is \"Jingle Jangle: A Christmas Journey\"?" },
        { value: 600, clue: "In \"It's a Wonderful Life,\" Clarence is trying to earn these by helping George Bailey.", answer: "What are his wings?" }
      ]
    },

    {
      name: "R&B & Pop Christmas",
      clues: [
        { value: 100, clue: "Mariah Carey released this holiday hit in 1994, and it climbs back up the charts almost every December.", answer: "What is \"All I Want for Christmas Is You\"?" },
        { value: 100, clue: "The Jackson 5 sing about catching their mother with Santa in this song.", answer: "What is \"I Saw Mommy Kissing Santa Claus\"?" },
        { value: 100, clue: "Run-D.M.C. released this 1987 hip-hop classic about Christmas in their Queens neighborhood.", answer: "What is \"Christmas in Hollis\"?" },
        { value: 200, clue: "This 1984 Wham! single was kept out of the UK's No. 1 spot by Band Aid, but finally reached No. 1 there in 2021.", answer: "What is \"Last Christmas\"?" },
        { value: 200, clue: "José Feliciano's 1970 hit wishes everyone a merry Christmas in both Spanish and English.", answer: "What is \"Feliz Navidad\"?" },
        { value: 200, clue: "Ariana Grande asks Santa whether her crush is for real in this 2014 single.", answer: "What is \"Santa Tell Me\"?" },
        { value: 300, clue: "Donny Hathaway co-wrote and released this soulful holiday classic in 1970.", answer: "What is \"This Christmas\"?" },
        { value: 300, clue: "Brenda Lee was just 13 when she recorded this 1958 party hit.", answer: "What is \"Rockin' Around the Christmas Tree\"?" },
        { value: 300, clue: "Chuck Berry tells Santa's most famous reindeer to hurry in this 1958 rock and roll song.", answer: "What is \"Run Rudolph Run\"?" },
        { value: 400, clue: "Led by a young Michael, this Motown family group released a 1970 Christmas album featuring \"Santa Claus Is Coming to Town.\"", answer: "Who are the Jackson 5?" },
        { value: 400, clue: "Whitney Houston and Run-D.M.C. both appear on this 1987 holiday album that raised money for the Special Olympics.", answer: "What is \"A Very Special Christmas\"?" },
        { value: 400, clue: "Boyz II Men released their 1993 holiday album, \"Christmas Interpretations,\" on this Detroit-born record label.", answer: "What is Motown?" },
        { value: 500, clue: "Stevie Wonder recorded this Motown song, also the title of his 1967 holiday album, about hoping for a world without war.", answer: "What is \"Someday at Christmas\"?" },
        { value: 500, clue: "Charles Brown first recorded this bluesy standard in 1960; the Eagles covered it in 1978.", answer: "What is \"Please Come Home for Christmas\"?" },
        { value: 500, clue: "Luther Vandross named his 1995 holiday album this, one word longer than Donny Hathaway's classic.", answer: "What is \"This Is Christmas\"?" },
        { value: 600, clue: "Diana Ross sang lead on this Motown group's 1965 holiday album, \"Merry Christmas.\"", answer: "Who are the Supremes?" },
        { value: 600, clue: "Marvin Gaye recorded this song in 1972 from the point of view of a prisoner of war in Vietnam.", answer: "What is \"I Want to Come Home for Christmas\"?" },
        { value: 600, clue: "This 1984 Band Aid charity single kept Wham!'s \"Last Christmas\" from reaching No. 1 in the UK.", answer: "What is \"Do They Know It's Christmas?\"" }
      ]
    },

    {
      name: "Santa & Crew",
      clues: [
        { value: 100, clue: "In Clement Clarke Moore's 1823 poem, Santa's sleigh is pulled by this many reindeer.", answer: "What is eight?" },
        { value: 100, clue: "This reindeer with a glowing nose first joined Santa's team in a 1939 story.", answer: "Who is Rudolph?" },
        { value: 100, clue: "Kids on the naughty list are said to find this black rock in their stockings.", answer: "What is coal?" },
        { value: 200, clue: "In the United Kingdom, Santa usually goes by this two-word name.", answer: "Who is Father Christmas?" },
        { value: 200, clue: "In France, children wait for gifts from this man.", answer: "Who is Père Noël?" },
        { value: 200, clue: "In the song, the other reindeer would not let Rudolph join in these.", answer: "What are reindeer games?" },
        { value: 300, clue: "Santa sorts every child onto one of these two lists.", answer: "What are naughty and nice?" },
        { value: 300, clue: "Thanks to a misprinted phone number in a 1955 newspaper ad, this U.S.-Canadian military command now tracks Santa every Christmas Eve.", answer: "What is NORAD?" },
        { value: 300, clue: "In Italy, this kind old witch flies on her broom to deliver gifts on the night before Epiphany.", answer: "Who is La Befana?" },
        { value: 400, clue: "Dasher, Dancer, Prancer, Vixen, Comet, and Cupid are six of Santa's reindeer. Name the other two from the classic poem.", answer: "Who are Donner and Blitzen?" },
        { value: 400, clue: "In the Netherlands, this gift-bringer arrives by steamboat in mid-November.", answer: "Who is Sinterklaas?" },
        { value: 400, clue: "Political cartoonist Thomas Nast drew Santa for this magazine in the 1860s.", answer: "What is Harper's Weekly?" },
        { value: 500, clue: "The real-life inspiration for Santa, this 4th-century bishop lived in Myra, in modern-day Turkey.", answer: "Who is Saint Nicholas?" },
        { value: 500, clue: "Starting in 1931, this artist's Coca-Cola ads helped shape the modern image of Santa.", answer: "Who is Haddon Sundblom?" },
        { value: 500, clue: "Clement Clarke Moore's poem calls Santa \"a right jolly old\" one of these.", answer: "What is an elf?" },
        { value: 600, clue: "In 1897, 8-year-old Virginia O'Hanlon wrote to this New York newspaper to ask if Santa was real.", answer: "What is The Sun?" },
        { value: 600, clue: "Clement Clarke Moore's poem was first published anonymously in 1823 under this title.", answer: "What is \"A Visit from St. Nicholas\"?" },
        { value: 600, clue: "Finland says Santa really lives in this northern region, home to Santa Claus Village in Rovaniemi.", answer: "What is Lapland?" }
      ]
    },

    {
      name: "Christmas TV Classics",
      clues: [
        { value: 100, clue: "A magic silk hat brings this snowman to life in a 1969 animated TV special.", answer: "Who is Frosty the Snowman?" },
        { value: 100, clue: "Charlie Brown's dog wins a decorating contest with his doghouse in \"A Charlie Brown Christmas.\"", answer: "Who is Snoopy?" },
        { value: 100, clue: "The Grinch ties a single antler to this loyal dog's head.", answer: "Who is Max?" },
        { value: 200, clue: "In the 1966 TV special narrated by Boris Karloff, this green grump tries to steal Christmas from Whoville.", answer: "Who is the Grinch?" },
        { value: 200, clue: "In the 1964 \"Rudolph\" special, this elf would rather be a dentist than make toys.", answer: "Who is Hermey?" },
        { value: 200, clue: "In \"Frosty the Snowman,\" this bumbling magician wants his hat back.", answer: "Who is Professor Hinkle?" },
        { value: 300, clue: "In \"A Charlie Brown Christmas,\" Charlie Brown picks a small, droopy one of these for the school play.", answer: "What is a Christmas tree?" },
        { value: 300, clue: "On the Island of Misfit Toys, this jack-in-the-box is sad because of his name.", answer: "Who is Charlie-in-the-Box?" },
        { value: 300, clue: "Jimmy Durante narrates this 1969 animated special.", answer: "What is \"Frosty the Snowman\"?" },
        { value: 400, clue: "Burl Ives voices Sam the Snowman, the narrator of this 1964 stop-motion special.", answer: "What is \"Rudolph the Red-Nosed Reindeer\"?" },
        { value: 400, clue: "This jazz pianist's trio recorded the music for \"A Charlie Brown Christmas.\"", answer: "Who is Vince Guaraldi?" },
        { value: 400, clue: "Fred Astaire plays a singing mailman who narrates this 1970 special about Kris Kringle's early life.", answer: "What is \"Santa Claus Is Comin' to Town\"?" },
        { value: 500, clue: "In \"A Charlie Brown Christmas,\" this blanket-carrying character explains what Christmas is all about.", answer: "Who is Linus?" },
        { value: 500, clue: "Yukon Cornelius tames this abominable snow monster in the 1964 \"Rudolph\" special.", answer: "Who is the Bumble?" },
        { value: 500, clue: "These two feuding brothers control the weather in 1974's \"The Year Without a Santa Claus.\"", answer: "Who are Heat Miser and Snow Miser?" },
        { value: 600, clue: "In \"A Charlie Brown Christmas,\" Lucy charges this much for psychiatric help at her booth.", answer: "What is five cents?" },
        { value: 600, clue: "Prospector Yukon Cornelius spends the \"Rudolph\" special searching for these two treasures.", answer: "What are silver and gold?" },
        { value: 600, clue: "\"A Charlie Brown Christmas\" first aired on this TV network in 1965.", answer: "What is CBS?" }
      ]
    },

    {
      name: "Deck the Halls",
      clues: [
        { value: 100, clue: "Tradition says two people caught standing under this plant should share a kiss.", answer: "What is mistletoe?" },
        { value: 100, clue: "Kids hang these by the fireplace on Christmas Eve, hoping Santa fills them.", answer: "What are stockings?" },
        { value: 100, clue: "Many families top the tree with either a star or one of these.", answer: "What is an angel?" },
        { value: 200, clue: "This shiny, stringy tree decoration was first made from real silver.", answer: "What is tinsel?" },
        { value: 200, clue: "This ring of evergreen branches often hangs on the front door.", answer: "What is a wreath?" },
        { value: 200, clue: "Strung on thread, this puffy snack decorates old-fashioned trees.", answer: "What is popcorn?" },
        { value: 300, clue: "Whoever finds this vegetable-shaped ornament hidden in the tree gets an extra gift.", answer: "What is a Christmas pickle?" },
        { value: 300, clue: "A famous carol says to deck the halls with boughs of this spiky plant.", answer: "What is holly?" },
        { value: 300, clue: "Germany is famous for these open-air holiday fairs selling ornaments, mulled wine, and gingerbread.", answer: "What are Christmas markets?" },
        { value: 400, clue: "This red-leafed plant, native to Mexico, is named after the first U.S. minister to Mexico.", answer: "What is a poinsettia?" },
        { value: 400, clue: "In 1882, Thomas Edison's partner Edward Johnson made the first electric string of these.", answer: "What are Christmas lights?" },
        { value: 400, clue: "The Rockefeller Center tree in this city has been lit every year since 1933.", answer: "What is New York City?" },
        { value: 500, clue: "Queen Victoria and Prince Albert made this German tradition popular in England in the 1840s.", answer: "What is the Christmas tree?" },
        { value: 500, clue: "In 1895, this president became the first to light the White House tree with electric lights.", answer: "Who is Grover Cleveland?" },
        { value: 500, clue: "In Ukraine, finding this creature's web on the Christmas tree is said to bring good luck.", answer: "What is a spider?" },
        { value: 600, clue: "Every year since 1947, this country has given London the giant Christmas tree in Trafalgar Square.", answer: "What is Norway?" },
        { value: 600, clue: "In 1923, this president lit the first National Christmas Tree.", answer: "Who is Calvin Coolidge?" },
        { value: 600, clue: "Glass Christmas ornaments were first made in the 1840s in this small German town.", answer: "What is Lauscha?" }
      ]
    },

    {
      name: "Christmas History",
      clues: [
        { value: 100, clue: "Christmas celebrates the birth of this person.", answer: "Who is Jesus?" },
        { value: 100, clue: "Kids count down to Christmas by opening little doors on this kind of calendar.", answer: "What is an Advent calendar?" },
        { value: 100, clue: "Songs sung door to door at Christmastime are called these.", answer: "What are carols?" },
        { value: 200, clue: "The day after Christmas is a holiday with this name in the UK and Canada.", answer: "What is Boxing Day?" },
        { value: 200, clue: "Charles Dickens published this story about Ebenezer Scrooge in 1843.", answer: "What is \"A Christmas Carol\"?" },
        { value: 200, clue: "Kwanzaa, first celebrated in 1966, begins on this date.", answer: "What is December 26?" },
        { value: 300, clue: "In 1914, British and German soldiers stopped fighting for this unofficial World War I ceasefire.", answer: "What is the Christmas Truce?" },
        { value: 300, clue: "The first Christmas card was sent in 1843 in this country.", answer: "What is England?" },
        { value: 300, clue: "Many Orthodox churches that follow the old Julian calendar celebrate Christmas on this January date.", answer: "What is January 7?" },
        { value: 400, clue: "The \"X\" in \"Xmas\" stands for this Greek letter, the first letter of \"Christ\" in Greek.", answer: "What is chi?" },
        { value: 400, clue: "The Puritans of this American colony banned Christmas celebrations from 1659 to 1681.", answer: "What is Massachusetts?" },
        { value: 400, clue: "Ulysses S. Grant made Christmas a U.S. federal holiday in this year.", answer: "What is 1870?" },
        { value: 500, clue: "This professor created Kwanzaa in 1966.", answer: "Who is Maulana Karenga?" },
        { value: 500, clue: "In 1965, astronauts on this NASA mission played \"Jingle Bells\" in space.", answer: "What is Gemini 6?" },
        { value: 500, clue: "This Roman festival in December featured feasting and gift-giving.", answer: "What is Saturnalia?" },
        { value: 600, clue: "In 1223, this saint staged the first live nativity scene in Greccio, Italy.", answer: "Who is Saint Francis of Assisi?" },
        { value: 600, clue: "NORAD's Santa tracking began after a newspaper ad for this department store printed the wrong phone number.", answer: "What is Sears?" },
        { value: 600, clue: "On Christmas Eve 1968, the Apollo 8 crew read from the Book of Genesis while orbiting this.", answer: "What is the Moon?" }
      ]
    },

    {
      name: "Christmas by the Numbers",
      clues: [
        { value: 100, clue: "The classic carol counts this many days of Christmas.", answer: "What is twelve?" },
        { value: 100, clue: "Counting Rudolph, Santa's team has this many reindeer.", answer: "What is nine?" },
        { value: 100, clue: "On the fifth day of Christmas, the carol's true love sends this many golden rings.", answer: "What is five?" },
        { value: 200, clue: "Not counting Jacob Marley, this many ghosts visit Ebenezer Scrooge.", answer: "What is three?" },
        { value: 200, clue: "A snowflake almost always has this many sides.", answer: "What is six?" },
        { value: 200, clue: "Most Advent calendars count from December 1 to this date.", answer: "What is December 24?" },
        { value: 300, clue: "Kwanzaa lasts this many days.", answer: "What is seven?" },
        { value: 300, clue: "In the carol, this many maids are a-milking.", answer: "What is eight?" },
        { value: 300, clue: "Advent includes this many Sundays before Christmas.", answer: "What is four?" },
        { value: 400, clue: "Mariah Carey's \"All I Want for Christmas Is You\" first hit No. 1 on the Billboard Hot 100 in this year.", answer: "What is 2019?" },
        { value: 400, clue: "Counting from December 25, the twelfth day of Christmas falls on this date.", answer: "What is January 5?" },
        { value: 500, clue: "Counting every day of the carol, the true love sends this many turtle doves in total.", answer: "What is 22?" },
        { value: 500, clue: "On the twelfth day alone, the carol lists this many gifts (1 + 2 + ... + 12).", answer: "What is 78?" },
        { value: 600, clue: "Counting repeats across all twelve days, the carol's true love sends this many gifts in total.", answer: "What is 364?" },
        { value: 600, clue: "Partridges, doves, hens, calling birds, geese, and swans: the twelfth day alone brings this many birds.", answer: "What is 23?" }
      ]
    },

    {
      name: "Finish the Title",
      clues: [
        { value: 100, clue: "Gene Autry, 1949: \"Rudolph the Red-Nosed ___\"", answer: "What is \"Rudolph the Red-Nosed Reindeer\"?" },
        { value: 100, clue: "Gene Autry, 1950: \"Frosty the ___\"", answer: "What is \"Frosty the Snowman\"?" },
        { value: 100, clue: "Bobby Helms, 1957: \"Jingle Bell ___\"", answer: "What is \"Jingle Bell Rock\"?" },
        { value: 200, clue: "Andy Williams, 1963: \"It's the Most Wonderful Time of the ___\"", answer: "What is \"It's the Most Wonderful Time of the Year\"?" },
        { value: 200, clue: "Judy Garland, 1944: \"Have Yourself a Merry Little ___\"", answer: "What is \"Have Yourself a Merry Little Christmas\"?" },
        { value: 200, clue: "A carol about a boy who plays for the newborn king: \"The Little Drummer ___\"", answer: "What is \"The Little Drummer Boy\"?" },
        { value: 300, clue: "Elmo & Patsy, 1979: \"Grandma Got Run Over by a ___\"", answer: "What is \"Grandma Got Run Over by a Reindeer\"?" },
        { value: 300, clue: "Whitney Houston, 1987: \"Do You Hear What I ___\"", answer: "What is \"Do You Hear What I Hear?\"" },
        { value: 300, clue: "The Jackson 5, 1970: \"Santa Claus Is Coming to ___\"", answer: "What is \"Santa Claus Is Coming to Town\"?" },
        { value: 400, clue: "A 1950s holiday standard about city sidewalks: \"Silver ___\"", answer: "What is \"Silver Bells\"?" },
        { value: 400, clue: "A French carol from 1847: \"O Holy ___\"", answer: "What is \"O Holy Night\"?" },
        { value: 400, clue: "A Charles Wesley carol: \"Hark! The Herald Angels ___\"", answer: "What is \"Hark! The Herald Angels Sing\"?" },
        { value: 500, clue: "Darlene Love, 1963: \"Christmas (Baby Please Come ___)\"", answer: "What is \"Christmas (Baby Please Come Home)\"?" },
        { value: 500, clue: "The Beach Boys, 1963: \"Little Saint ___\"", answer: "What is \"Little Saint Nick\"?" },
        { value: 500, clue: "Clarence Carter, 1968: \"Back Door ___\"", answer: "What is \"Back Door Santa\"?" },
        { value: 600, clue: "The Staple Singers, 1970: \"Who Took the Merry Out of ___?\"", answer: "What is \"Who Took the Merry Out of Christmas?\"" },
        { value: 600, clue: "Charles Brown, 1947, later covered by Chuck Berry: \"Merry Christmas ___\"", answer: "What is \"Merry Christmas Baby\"?" },
        { value: 600, clue: "The Waitresses, 1981: \"Christmas ___\"", answer: "What is \"Christmas Wrapping\"?" }
      ]
    }
  ],

  finals: [
    { category: "Christmas History", clue: "In 1836, this became the first U.S. state to make Christmas an official holiday.", answer: "What is Alabama?" },
    { category: "Carols", clue: "Written in 1818 by Joseph Mohr and Franz Xaver Gruber, this carol is listed as part of Austria's cultural heritage.", answer: "What is \"Silent Night\"?" },
    { category: "Christmas Movies", clue: "Bing Crosby first sang \"White Christmas\" in this 1942 film.", answer: "What is \"Holiday Inn\"?" },
    { category: "Word Origins", clue: "\"Noel\" comes from the Latin word \"natalis,\" which means this.", answer: "What is birth (or birthday)?" },
    { category: "Christmas History", clue: "In 1843, Henry Cole had about 1,000 of these printed, the first of their kind sold to the public.", answer: "What are Christmas cards?" },
    { category: "Holiday Hits", clue: "Mariah Carey co-wrote \"All I Want for Christmas Is You\" with this songwriter and producer.", answer: "Who is Walter Afanasieff?" },
    { category: "Holiday Hits", clue: "Mel Tormé co-wrote \"The Christmas Song,\" made famous by Nat King Cole, with this partner.", answer: "Who is Robert Wells?" },
    { category: "Christmas in Space", clue: "In 1965, the Gemini 6 astronauts played \"Jingle Bells\" on these two small instruments they snuck aboard.", answer: "What are a harmonica and bells?" }
  ]
};
