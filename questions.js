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
        { value: 200, clue: "Eddie Murphy and Dan Aykroyd swap lives in this 1983 comedy set at Christmastime.", answer: "What is \"Trading Places\"?" },
        { value: 300, clue: "In \"It's a Wonderful Life,\" an angel named Clarence shows this man what his town would be like without him.", answer: "Who is George Bailey?" },
        { value: 300, clue: "In \"Home Alone 2: Lost in New York,\" Kevin checks into this famous hotel.", answer: "What is the Plaza Hotel?" },
        { value: 300, clue: "In \"Elf,\" Buddy gets a job in the Christmas department of this New York store.", answer: "What is Gimbels?" },
        { value: 400, clue: "In \"Miracle on 34th Street,\" the department store Santa insists this is his real name.", answer: "Who is Kris Kringle?" },
        { value: 400, clue: "In \"Jingle All the Way,\" Arnold Schwarzenegger races around town hunting for this sold-out action figure.", answer: "Who is Turbo-Man?" },
        { value: 400, clue: "In \"Jingle All the Way,\" Sinbad plays Myron, a stressed-out dad who works as this.", answer: "What is a mailman?" },
        { value: 500, clue: "In \"Gremlins,\" one of the three rules is never to feed Gizmo after this time.", answer: "What is midnight?" },
        { value: 500, clue: "In \"Elf,\" Buddy says the four main food groups are candy, candy canes, candy corn, and this.", answer: "What is syrup?" },
        { value: 500, clue: "In \"Die Hard,\" Sgt. Al Powell, the cop on the radio with John McClane, is played by this actor, later TV's Carl Winslow.", answer: "Who is Reginald VelJohnson?" },
        { value: 600, clue: "In \"Die Hard,\" John McClane fights off thieves at a Christmas party in this fictional Los Angeles skyscraper.", answer: "What is Nakatomi Plaza?" },
        { value: 600, clue: "In \"Home Alone,\" burglars Harry and Marv call themselves by this name.", answer: "Who are the Wet Bandits?" },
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
        { value: 600, clue: "This 1984 Band Aid charity single kept Wham!'s \"Last Christmas\" from reaching No. 1 in the UK.", answer: "What is \"Do They Know It's Christmas?\"" },
        { value: 100, clue: "Mariah Carey's \"All I Want for Christmas Is You\" comes from her 1994 album with this simple title.", answer: "What is \"Merry Christmas\"?" },
        { value: 200, clue: "Ella Fitzgerald released this swinging holiday album in 1960.", answer: "What is \"Ella Wishes You a Swinging Christmas\"?" },
        { value: 300, clue: "Eartha Kitt's flirty 1953 hit asks Santa for a sable, a convertible, and more.", answer: "What is \"Santa Baby\"?" },
        { value: 400, clue: "The Jackson 5's 1970 Christmas album was produced by this Motown songwriting team, also behind \"ABC.\"", answer: "Who are The Corporation?" },
        { value: 500, clue: "The Drifters' 1954 doo-wop version of this Irving Berlin song is a holiday favorite.", answer: "What is \"White Christmas\"?" },
        { value: 600, clue: "Eartha Kitt first recorded \"Santa Baby\" in this year.", answer: "What is 1953?" }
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
        { value: 300, clue: "In \"Bad Santa,\" Tony Cox plays Marcus, who works the mall alongside Santa dressed as this.", answer: "What is an elf?" },
        { value: 400, clue: "Dasher, Dancer, Prancer, Vixen, Comet, and Cupid are six of Santa's reindeer. Name the other two from the classic poem.", answer: "Who are Donner and Blitzen?" },
        { value: 400, clue: "In the Netherlands, this gift-bringer arrives by steamboat in mid-November.", answer: "Who is Sinterklaas?" },
        { value: 400, clue: "In \"The Perfect Holiday\" (2007), this actor plays a songwriter who takes a job as a mall Santa.", answer: "Who is Morris Chestnut?" },
        { value: 500, clue: "The real-life inspiration for Santa, this 4th-century bishop lived in Myra, in modern-day Turkey.", answer: "Who is Saint Nicholas?" },
        { value: 500, clue: "Starting in 1931, this artist's Coca-Cola ads helped shape the modern image of Santa.", answer: "Who is Haddon Sundblom?" },
        { value: 500, clue: "In \"The Santa Clause 3,\" Aisha Tyler plays this member of the Council of Legendary Figures.", answer: "Who is Mother Nature?" },
        { value: 600, clue: "In 1897, 8-year-old Virginia O'Hanlon wrote to this New York newspaper to ask if Santa was real.", answer: "What is The Sun?" },
        { value: 600, clue: "Clement Clarke Moore's poem was first published anonymously in 1823 under this title.", answer: "What is \"A Visit from St. Nicholas\"?" },
        { value: 600, clue: "In 2016, Larry Jefferson became the first Black Santa at this giant Minnesota shopping center.", answer: "What is the Mall of America?" }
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
        { value: 300, clue: "Eddie Murphy voices Donkey in this 2007 holiday TV special.", answer: "What is \"Shrek the Halls\"?" },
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
        { value: 500, clue: "Life-size replicas of this Portuguese water dog decorated the White House every Christmas during the Obama years.", answer: "Who is Bo?" },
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
        { value: 200, clue: "Nat King Cole's 1946 recording of this song, about chestnuts roasting on an open fire, became a holiday standard.", answer: "What is \"The Christmas Song\"?" },
        { value: 300, clue: "In 1914, British and German soldiers stopped fighting for this unofficial World War I ceasefire.", answer: "What is the Christmas Truce?" },
        { value: 300, clue: "The first Christmas card was sent in 1843 in this country.", answer: "What is England?" },
        { value: 300, clue: "Many Orthodox churches that follow the old Julian calendar celebrate Christmas on this January date.", answer: "What is January 7?" },
        { value: 400, clue: "The \"X\" in \"Xmas\" stands for this Greek letter, the first letter of \"Christ\" in Greek.", answer: "What is chi?" },
        { value: 400, clue: "The Puritans of this American colony banned Christmas celebrations from 1659 to 1681.", answer: "What is Massachusetts?" },
        { value: 400, clue: "Ulysses S. Grant made Christmas a U.S. federal holiday in this year.", answer: "What is 1870?" },
        { value: 500, clue: "On Christmas Day 1854, this Underground Railroad conductor led three of her brothers to freedom.", answer: "Who is Harriet Tubman?" },
        { value: 500, clue: "In 1965, astronauts on this NASA mission played \"Jingle Bells\" in space.", answer: "What is Gemini 6?" },
        { value: 500, clue: "In his 1845 autobiography, this abolitionist wrote about the days between Christmas and New Year's on plantations.", answer: "Who is Frederick Douglass?" },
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
        { value: 300, clue: "Donny Hathaway released \"This Christmas\" in this year.", answer: "What is 1970?" },
        { value: 300, clue: "In the carol, this many maids are a-milking.", answer: "What is eight?" },
        { value: 300, clue: "Advent includes this many Sundays before Christmas.", answer: "What is four?" },
        { value: 400, clue: "Mariah Carey's \"All I Want for Christmas Is You\" first hit No. 1 on the Billboard Hot 100 in this year.", answer: "What is 2019?" },
        { value: 400, clue: "Counting from December 25, the twelfth day of Christmas falls on this date.", answer: "What is January 5?" },
        { value: 500, clue: "Counting every day of the carol, the true love sends this many turtle doves in total.", answer: "What is 22?" },
        { value: 500, clue: "On the twelfth day alone, the carol lists this many gifts (1 + 2 + ... + 12).", answer: "What is 78?" },
        { value: 600, clue: "Counting repeats across all twelve days, the carol's true love sends this many gifts in total.", answer: "What is 364?" },
        { value: 600, clue: "Partridges, doves, hens, calling birds, geese, and swans: the twelfth day alone brings this many birds.", answer: "What is 23?" },
        { value: 400, clue: "Run-D.M.C.'s \"Christmas in Hollis\" came out in this year.", answer: "What is 1987?" },
        { value: 500, clue: "Stevie Wonder was this old when his album \"Someday at Christmas\" came out in 1967.", answer: "What is 17?" },
        { value: 600, clue: "Counting repeats across all twelve days, the true love sends this many leaping lords.", answer: "What is 30?" }
      ]
    },

    {
      name: "Finish the Title",
      clues: [
        { value: 100, clue: "Gene Autry, 1949: \"Rudolph the Red-Nosed ___\"", answer: "What is \"Rudolph the Red-Nosed Reindeer\"?" },
        { value: 100, clue: "Mariah Carey, 1994: \"All I Want for Christmas Is ___\"", answer: "What is \"All I Want for Christmas Is You\"?" },
        { value: 100, clue: "Bobby Helms, 1957: \"Jingle Bell ___\"", answer: "What is \"Jingle Bell Rock\"?" },
        { value: 200, clue: "Andy Williams, 1963: \"It's the Most Wonderful Time of the ___\"", answer: "What is \"It's the Most Wonderful Time of the Year\"?" },
        { value: 200, clue: "Judy Garland, 1944: \"Have Yourself a Merry Little ___\"", answer: "What is \"Have Yourself a Merry Little Christmas\"?" },
        { value: 200, clue: "Boyz II Men with Brian McKnight, 1993: \"Let It ___\"", answer: "What is \"Let It Snow\"?" },
        { value: 300, clue: "Elmo & Patsy, 1979: \"Grandma Got Run Over by a ___\"", answer: "What is \"Grandma Got Run Over by a Reindeer\"?" },
        { value: 300, clue: "Whitney Houston, 1987: \"Do You Hear What I ___\"", answer: "What is \"Do You Hear What I Hear?\"" },
        { value: 300, clue: "The Jackson 5, 1970: \"Santa Claus Is Coming to ___\"", answer: "What is \"Santa Claus Is Coming to Town\"?" },
        { value: 400, clue: "Ray Charles, 1985: \"The Spirit of ___\"", answer: "What is \"The Spirit of Christmas\"?" },
        { value: 400, clue: "A French carol from 1847: \"O Holy ___\"", answer: "What is \"O Holy Night\"?" },
        { value: 400, clue: "A Charles Wesley carol: \"Hark! The Herald Angels ___\"", answer: "What is \"Hark! The Herald Angels Sing\"?" },
        { value: 500, clue: "Darlene Love, 1963: \"Christmas (Baby Please Come ___)\"", answer: "What is \"Christmas (Baby Please Come Home)\"?" },
        { value: 500, clue: "Luther Vandross, 1995: \"Every Year, Every ___\"", answer: "What is \"Every Year, Every Christmas\"?" },
        { value: 500, clue: "Clarence Carter, 1968: \"Back Door ___\"", answer: "What is \"Back Door Santa\"?" },
        { value: 600, clue: "The Staple Singers, 1970: \"Who Took the Merry Out of ___?\"", answer: "What is \"Who Took the Merry Out of Christmas?\"" },
        { value: 600, clue: "Charles Brown, 1947, later covered by Chuck Berry: \"Merry Christmas ___\"", answer: "What is \"Merry Christmas Baby\"?" },
        { value: 600, clue: "The Emotions, 1973: \"What Do the Lonely Do at ___?\"", answer: "What is \"What Do the Lonely Do at Christmas?\"" }
      ]
    },

    {
      name: "Black Christmas Movies",
      clues: [
        { value: 100, clue: "Tyler Perry's tough-talking grandma spends the holidays in a small Alabama town in this 2013 movie.", answer: "What is \"A Madea Christmas\"?" },
        { value: 100, clue: "Ice Cube and Mike Epps get robbed by a thief dressed as Santa in this 2002 sequel.", answer: "What is \"Friday After Next\"?" },
        { value: 100, clue: "Chris Brown plays the youngest Whitfield son, who dreams of singing, in this 2007 family movie.", answer: "What is \"This Christmas\"?" },
        { value: 200, clue: "Denzel Washington plays an angel named Dudley opposite Whitney Houston in this 1996 film.", answer: "What is \"The Preacher's Wife\"?" },
        { value: 200, clue: "Queen Latifah plays Georgia Byrd, who spends her savings on a dream holiday trip, in this 2006 comedy.", answer: "What is \"Last Holiday\"?" },
        { value: 200, clue: "Morris Chestnut, Taye Diggs, and Nia Long reunite for Christmas in this 2013 sequel.", answer: "What is \"The Best Man Holiday\"?" },
        { value: 300, clue: "Danny Glover, Gabrielle Union, and Mo'Nique star in this 2016 film about a family's first Christmas after Mom passes.", answer: "What is \"Almost Christmas\"?" },
        { value: 300, clue: "Kat Graham plays a photographer whose antique Advent calendar seems to predict the future in this 2018 Netflix movie.", answer: "What is \"The Holiday Calendar\"?" },
        { value: 300, clue: "In \"The Preacher's Wife,\" Whitney Houston's husband, a minister, is played by this actor.", answer: "Who is Courtney B. Vance?" },
        { value: 400, clue: "Forest Whitaker plays toymaker Jeronicus Jangle in this 2020 Netflix musical.", answer: "What is \"Jingle Jangle: A Christmas Journey\"?" },
        { value: 400, clue: "This director made both \"The Best Man\" (1999) and \"The Best Man Holiday\" (2013).", answer: "Who is Malcolm D. Lee?" },
        { value: 400, clue: "Mariah Carey made her directing debut with this 2015 Hallmark Channel movie.", answer: "What is \"A Christmas Melody\"?" },
        { value: 500, clue: "This writer-director made both \"Almost Christmas\" (2016) and \"Jingle Jangle\" (2020).", answer: "Who is David E. Talbert?" },
        { value: 500, clue: "In \"Jingle Jangle,\" this young actress plays Journey, the toymaker's inventive granddaughter.", answer: "Who is Madalen Mills?" },
        { value: 500, clue: "In \"Last Holiday,\" Georgia Byrd travels to a luxury spa hotel in this European country.", answer: "What is the Czech Republic?" },
        { value: 600, clue: "The 2013 movie \"Black Nativity\" is based on a 1961 Christmas play by this Harlem Renaissance poet.", answer: "Who is Langston Hughes?" },
        { value: 600, clue: "In the 2013 film \"Black Nativity,\" Jennifer Hudson plays a mother and this Oscar winner plays the preacher grandfather.", answer: "Who is Forest Whitaker?" },
        { value: 600, clue: "In \"The Best Man Holiday,\" football star Lance Sullivan plays for this NFL team.", answer: "Who are the New York Giants?" },
        { value: 100, clue: "Morris Chestnut plays a songwriter working as a mall Santa in this 2007 romantic comedy.", answer: "What is \"The Perfect Holiday\"?" },
        { value: 200, clue: "Romany Malco plays a widowed radio DJ in this 2019 Netflix holiday movie.", answer: "What is \"Holiday Rush\"?" },
        { value: 300, clue: "Octavia Spencer co-stars with Will Ferrell and Ryan Reynolds in this 2022 musical spin on \"A Christmas Carol.\"", answer: "What is \"Spirited\"?" },
        { value: 400, clue: "Vanessa Williams plays pop star Ebony Scrooge in this 2000 VH1 movie.", answer: "What is \"A Diva's Christmas Carol\"?" },
        { value: 500, clue: "In \"The Best Man Holiday,\" the guys perform a routine to this New Edition song.", answer: "What is \"Can You Stand the Rain\"?" },
        { value: 600, clue: "Ving Rhames plays a drag performer who takes in a mother and daughter in this 2000 film.", answer: "What is \"Holiday Heart\"?" }
      ]
    },

    {
      name: "Soul & Hip-Hop Holidays",
      clues: [
        { value: 100, clue: "The Temptations' 1980 version of this carol is a holiday soul radio staple.", answer: "What is \"Silent Night\"?" },
        { value: 100, clue: "Kurtis Blow released this 1979 single, one of the first hip-hop holiday records.", answer: "What is \"Christmas Rappin'\"?" },
        { value: 100, clue: "Destiny's Child named their 2001 holiday album after this title track.", answer: "What is \"8 Days of Christmas\"?" },
        { value: 200, clue: "James Brown asked Santa to visit the neighborhood in this 1968 single.", answer: "What is \"Santa Claus Go Straight to the Ghetto\"?" },
        { value: 200, clue: "TLC's version of this song about a winter ride appeared on the \"Home Alone 2\" soundtrack in 1992.", answer: "What is \"Sleigh Ride\"?" },
        { value: 200, clue: "Otis Redding's soulful take on this Irving Berlin classic came out in 1968.", answer: "What is \"White Christmas\"?" },
        { value: 300, clue: "The O'Jays sang that the holidays mean nothing without someone special in this 1969 song.", answer: "What is \"Christmas Ain't Christmas, New Year's Ain't New Year's Without the One You Love\"?" },
        { value: 300, clue: "Snoop Dogg and friends covered James Brown's ghetto Santa song on this 1996 holiday album from Death Row Records.", answer: "What is \"Christmas on Death Row\"?" },
        { value: 300, clue: "Mary J. Blige put a pun on her name in the title of this 2013 holiday album.", answer: "What is \"A Mary Christmas\"?" },
        { value: 400, clue: "This R&B singer and producer released \"Christmas with Babyface\" in 1998.", answer: "Who is Babyface (Kenneth Edmonds)?" },
        { value: 400, clue: "Toni Braxton's 2001 holiday album shares its name with frozen ice crystals.", answer: "What is \"Snowflakes\"?" },
        { value: 400, clue: "John Legend put a play on his name in the title of this 2018 holiday album.", answer: "What is \"A Legendary Christmas\"?" },
        { value: 500, clue: "Donny Hathaway co-wrote \"This Christmas\" with this songwriter.", answer: "Who is Nadine McKinnor?" },
        { value: 500, clue: "This upbeat 1967 Stevie Wonder song lists all the things the holiday means to him.", answer: "What is \"What Christmas Means to Me\"?" },
        { value: 500, clue: "Whitney Houston released this holiday album in 2003.", answer: "What is \"One Wish: The Holiday Album\"?" },
        { value: 600, clue: "Booker T. & the M.G.'s released this instrumental holiday album on Stax in 1966.", answer: "What is \"In the Christmas Spirit\"?" },
        { value: 600, clue: "This original song from the Jackson 5's 1970 Christmas album asks people to give love instead of presents.", answer: "What is \"Give Love on Christmas Day\"?" },
        { value: 600, clue: "Darlene Love sang \"Christmas (Baby Please Come Home)\" on this late-night host's show nearly every year from 1986 to 2014.", answer: "Who is David Letterman?" },
        { value: 100, clue: "Chance the Rapper and Jeremih released this holiday mixtape in 2016.", answer: "What is \"Merry Christmas Lil' Mama\"?" },
        { value: 200, clue: "This Queens hip-hop group recorded \"Christmas in Hollis\" in 1987.", answer: "Who are Run-D.M.C.?" },
        { value: 300, clue: "Aretha Franklin's 2008 holiday album added her name to a Donny Hathaway title.", answer: "What is \"This Christmas, Aretha\"?" },
        { value: 400, clue: "Smokey Robinson & the Miracles punned on their name with this 1970 holiday album.", answer: "What is \"The Season for Miracles\"?" },
        { value: 500, clue: "The Temptations' 1980 holiday album, home of their \"Silent Night,\" borrows its title from a Jackson 5 song.", answer: "What is \"Give Love at Christmas\"?" },
        { value: 600, clue: "Run-D.M.C.'s \"Christmas in Hollis\" samples this 1968 Clarence Carter song.", answer: "What is \"Back Door Santa\"?" }
      ]
    },

    {
      name: "Holiday TV Moments",
      clues: [
        { value: 100, clue: "Anthony Anderson's Dre fights to be his office's first Black Santa on this sitcom.", answer: "What is \"black-ish\"?" },
        { value: 100, clue: "Will, Carlton, Uncle Phil, and Aunt Viv celebrate Christmas in Bel-Air on this sitcom.", answer: "What is \"The Fresh Prince of Bel-Air\"?" },
        { value: 100, clue: "Penny, Suga Mama, and Oscar celebrate the holidays on this Disney Channel cartoon.", answer: "What is \"The Proud Family\"?" },
        { value: 200, clue: "On \"The Office,\" Michael Scott turns the Secret Santa into this gift-stealing game.", answer: "What is a Yankee swap?" },
        { value: 200, clue: "On \"The Proud Family,\" Penny's tough grandma, voiced by Jo Marie Payton, goes by this name.", answer: "Who is Suga Mama?" },
        { value: 200, clue: "Chris Rock narrates this sitcom set in 1980s Brooklyn, whose holiday episode twists its title into a Christmas pun.", answer: "What is \"Everybody Hates Chris\"?" },
        { value: 300, clue: "On \"The Office,\" Michael blows way past the $20 Secret Santa limit by giving Ryan one of these.", answer: "What is an iPod?" },
        { value: 300, clue: "Ariana Grande, Jennifer Hudson, and Snoop Dogg joined Mariah Carey's 2020 \"Magical Christmas Special\" on this streaming service.", answer: "What is Apple TV+?" },
        { value: 300, clue: "On \"Family Matters,\" Jo Marie Payton plays Harriette, wife of this Chicago cop.", answer: "Who is Carl Winslow?" },
        { value: 400, clue: "The 2014 \"black-ish\" episode where Dre campaigns to play the office Santa has this title.", answer: "What is \"Black Santa/White Christmas\"?" },
        { value: 400, clue: "In a two-part \"Office\" episode, Michael takes the guys to this hibachi chain to forget their holiday troubles.", answer: "What is Benihana?" },
        { value: 400, clue: "Martha Stewart and this rapper co-hosted VH1's \"Potluck Dinner Party,\" holiday specials included.", answer: "Who is Snoop Dogg?" },
        { value: 500, clue: "Chris's mom, Rochelle, who has holiday rules for everything on \"Everybody Hates Chris,\" is played by this actress.", answer: "Who is Tichina Arnold?" },
        { value: 500, clue: "In \"Moroccan Christmas,\" Dwight hoards this hot holiday doll on \"The Office.\"", answer: "What is Princess Unicorn?" },
        { value: 500, clue: "\"The Simpsons\" aired its first full episode in December 1989, a Christmas story with this title.", answer: "What is \"Simpsons Roasting on an Open Fire\"?" },
        { value: 600, clue: "In that first \"Simpsons\" Christmas episode, the family adopts this greyhound.", answer: "Who is Santa's Little Helper?" },
        { value: 600, clue: "Before \"Everybody Hates Chris,\" Tichina Arnold played Pam on this '90s sitcom.", answer: "What is \"Martin\"?" },
        { value: 600, clue: "\"Everybody Hates Chris\" is set in this Brooklyn neighborhood, often shortened to Bed-Stuy.", answer: "What is Bedford-Stuyvesant?" },
        { value: 100, clue: "Steve Urkel celebrates Christmas with the Winslows on this sitcom.", answer: "What is \"Family Matters\"?" },
        { value: 200, clue: "On \"Everybody Hates Chris,\" Terry Crews plays this thrifty dad who knows the price of everything.", answer: "Who is Julius?" },
        { value: 300, clue: "This actor plays Uncle Phil on \"The Fresh Prince of Bel-Air.\"", answer: "Who is James Avery?" },
        { value: 400, clue: "On \"black-ish,\" Dre's dad, Pops, is played by this actor.", answer: "Who is Laurence Fishburne?" },
        { value: 500, clue: "On \"The Fresh Prince,\" this proper British butler grumbles his way through every Banks family Christmas.", answer: "Who is Geoffrey?" },
        { value: 600, clue: "Esther Rolle's Florida Evans hosts holiday dinners in a Chicago housing project on this '70s sitcom.", answer: "What is \"Good Times\"?" }
      ]
    },

    {
      name: "Pop Culture Christmas",
      clues: [
        { value: 100, clue: "Every November 1, this singer posts a video announcing \"It's time!\"", answer: "Who is Mariah Carey?" },
        { value: 100, clue: "This scout elf from a 2005 book sits around the house watching kids for Santa.", answer: "What is the Elf on the Shelf?" },
        { value: 100, clue: "This coffee chain's red holiday cups spark debate every year.", answer: "What is Starbucks?" },
        { value: 200, clue: "This cable channel's \"Countdown to Christmas\" airs new holiday rom-coms all season.", answer: "What is the Hallmark Channel?" },
        { value: 200, clue: "Polar bears became this soda brand's holiday mascots in 1993 ads.", answer: "What is Coca-Cola?" },
        { value: 200, clue: "This candy brand's holiday ad shows foil-wrapped chocolates ringing like bells.", answer: "What is Hershey's (Kisses)?" },
        { value: 300, clue: "In \"A Christmas Story,\" the Old Man wins this \"major award.\"", answer: "What is a leg lamp?" },
        { value: 300, clue: "In \"Love Actually,\" Chiwetel Ejiofor plays Peter, whose big day opens the movie. What is the event?", answer: "What is his wedding?" },
        { value: 300, clue: "Taylor Swift's 2019 holiday single is named after the kind of place she grew up on in Pennsylvania.", answer: "What is \"Christmas Tree Farm\"?" },
        { value: 400, clue: "Mariah Carey tried to trademark this title, but was turned down in 2022.", answer: "What is \"Queen of Christmas\"?" },
        { value: 400, clue: "Bill Murray, George Clooney, and Miley Cyrus appear in this 2015 Netflix holiday special.", answer: "What is \"A Very Murray Christmas\"?" },
        { value: 400, clue: "This producer and singer narrates the 2018 animated movie \"The Grinch.\"", answer: "Who is Pharrell Williams?" },
        { value: 500, clue: "In \"Love Actually,\" Hugh Grant plays this British official.", answer: "Who is the Prime Minister?" },
        { value: 500, clue: "In \"Home Alone,\" Kevin scares off a pizza delivery guy with a fake gangster movie with this title.", answer: "What is \"Angels with Filthy Souls\"?" },
        { value: 500, clue: "Kurt Russell plays Santa in this 2018 Netflix movie and its sequel.", answer: "What is \"The Christmas Chronicles\"?" },
        { value: 600, clue: "In \"Love Actually,\" Mark silently confesses his love at Juliet's door using these.", answer: "What are cue cards?" },
        { value: 600, clue: "The 2019 movie \"Last Christmas\" is built around the songs of this late singer.", answer: "Who is George Michael?" },
        { value: 600, clue: "Netflix's \"A Christmas Prince\" is set in this made-up European kingdom.", answer: "What is Aldovia?" },
        { value: 100, clue: "Tyler Perry plays this no-nonsense grandma, who got her own Christmas movie in 2013.", answer: "Who is Madea?" },
        { value: 200, clue: "These matching outfits are a staple of family Christmas morning photos.", answer: "What are matching pajamas?" },
        { value: 300, clue: "Mariah Carey and this hip-hop band played \"All I Want for Christmas Is You\" on classroom instruments on \"The Tonight Show\" in 2014.", answer: "Who are The Roots?" },
        { value: 400, clue: "Every year, NBC airs this tree-lighting special live from New York.", answer: "What is \"Christmas in Rockefeller Center\"?" },
        { value: 500, clue: "In \"Love Actually,\" aging rocker Billy Mack scores a holiday hit with this reworked song.", answer: "What is \"Christmas Is All Around\"?" },
        { value: 600, clue: "In \"Love Actually,\" Joanna sings this Mariah Carey song at the school Christmas concert.", answer: "What is \"All I Want for Christmas Is You\"?" }
      ]
    },

    {
      name: "Modern Holiday Hits",
      clues: [
        { value: 100, clue: "Justin Bieber released this holiday album in 2011.", answer: "What is \"Under the Mistletoe\"?" },
        { value: 100, clue: "Memes joke that this Canadian crooner thaws out every December, thanks to his 2011 album \"Christmas.\"", answer: "Who is Michael Bublé?" },
        { value: 100, clue: "Kelly Clarkson's 2013 hit says the only gift she needs is you, right here.", answer: "What is \"Underneath the Tree\"?" },
        { value: 200, clue: "*NSYNC released this holiday single in 1998.", answer: "What is \"Merry Christmas, Happy Holidays\"?" },
        { value: 200, clue: "In 2019, John Legend and Kelly Clarkson recorded an update of this wintry duet with new lyrics.", answer: "What is \"Baby, It's Cold Outside\"?" },
        { value: 200, clue: "This a cappella group released \"That's Christmas to Me\" in 2014.", answer: "Who is Pentatonix?" },
        { value: 300, clue: "Ariana Grande released this holiday EP in 2015.", answer: "What is \"Christmas & Chill\"?" },
        { value: 300, clue: "Gwen Stefani's 2017 holiday album shares its title with her duet with Blake Shelton.", answer: "What is \"You Make It Feel Like Christmas\"?" },
        { value: 300, clue: "Jennifer Hudson released this holiday album in 2021.", answer: "What is \"The Gift of Love\"?" },
        { value: 400, clue: "Sia released this holiday album in 2017.", answer: "What is \"Everyday Is Christmas\"?" },
        { value: 400, clue: "Mariah Carey's 2010 holiday album sequel has this punny title.", answer: "What is \"Merry Christmas II You\"?" },
        { value: 400, clue: "Fantasia released this holiday album in 2017.", answer: "What is \"Christmas After Midnight\"?" },
        { value: 500, clue: "Kem released this holiday album on Motown in 2012.", answer: "What is \"What Christmas Means\"?" },
        { value: 500, clue: "Wham!'s \"Last Christmas\" video was filmed at a ski resort in this country.", answer: "What is Switzerland?" },
        { value: 500, clue: "Taylor Swift released this six-song holiday EP in 2007.", answer: "What is \"The Taylor Swift Holiday Collection\"?" },
        { value: 600, clue: "Michael Bublé's album \"Christmas\" first came out in this year.", answer: "What is 2011?" },
        { value: 600, clue: "Mariah Carey's 2020 remake of \"Oh Santa!\" features Ariana Grande and this singer.", answer: "Who is Jennifer Hudson?" },
        { value: 600, clue: "This Sia song went viral on TikTok in 2020 as fans tried to sing it in one breath.", answer: "What is \"Snowman\"?" },
        { value: 100, clue: "Busta Rhymes raps on Justin Bieber's 2011 take on this carol about a boy with a drum.", answer: "What is \"The Little Drummer Boy\"?" },
        { value: 200, clue: "CeeLo Green released this holiday album in 2012.", answer: "What is \"CeeLo's Magic Moment\"?" },
        { value: 300, clue: "Leona Lewis's 2013 holiday hit counts down the nights until Christmas.", answer: "What is \"One More Sleep\"?" },
        { value: 400, clue: "This singer released \"A Tori Kelly Christmas\" in 2020.", answer: "Who is Tori Kelly?" },
        { value: 500, clue: "Sabrina Carpenter released this holiday EP in 2023.", answer: "What is \"Fruitcake\"?" },
        { value: 600, clue: "Mariah Carey's \"All I Want for Christmas Is You\" reached No. 1 in the UK for the first time in this year.", answer: "What is 2020?" }
      ]
    },

    {
      name: "Who Played Them?",
      clues: [
        { value: 100, clue: "This rapper and actor plays Craig in \"Friday After Next.\"", answer: "Who is Ice Cube?" },
        { value: 100, clue: "Denzel Washington plays this angel in \"The Preacher's Wife.\"", answer: "Who is Dudley?" },
        { value: 100, clue: "This star plays Georgia Byrd in \"Last Holiday.\"", answer: "Who is Queen Latifah?" },
        { value: 200, clue: "In \"This Christmas,\" this British actor plays Quentin, the oldest Whitfield son.", answer: "Who is Idris Elba?" },
        { value: 200, clue: "In \"Friday After Next,\" Mike Epps plays this character, Craig's cousin.", answer: "Who is Day-Day?" },
        { value: 200, clue: "In \"Almost Christmas,\" this comedian and Oscar winner plays Aunt May.", answer: "Who is Mo'Nique?" },
        { value: 300, clue: "In \"The Best Man Holiday,\" this actor plays Harper, a struggling author.", answer: "Who is Taye Diggs?" },
        { value: 300, clue: "In \"Last Holiday,\" this rapper and actor plays Sean, Georgia's crush.", answer: "Who is LL Cool J?" },
        { value: 300, clue: "In \"Spirited,\" this Oscar winner plays Kimberly, who works with the Ghost of Christmas Present.", answer: "Who is Octavia Spencer?" },
        { value: 400, clue: "In \"Jingle Jangle,\" Keegan-Michael Key plays this apprentice who steals Jangle's inventions.", answer: "Who is Gustafson?" },
        { value: 400, clue: "In \"Holiday Rush,\" Romany Malco's character Rush works as this.", answer: "What is a radio DJ?" },
        { value: 400, clue: "In \"The Best Man Holiday,\" Terrence Howard plays this wisecracking friend.", answer: "Who is Quentin?" },
        { value: 500, clue: "In \"This Christmas,\" Loretta Devine plays this family matriarch.", answer: "Who is Ma'Dere?" },
        { value: 500, clue: "In \"Jingle Jangle,\" this \"Cosby Show\" star tells the story to her grandchildren.", answer: "Who is Phylicia Rashad?" },
        { value: 500, clue: "In \"The Perfect Holiday,\" Queen Latifah and Terrence Howard play two spirits who narrate; Terrence's spirit has this name.", answer: "Who is Bah Humbug?" },
        { value: 600, clue: "In \"Black Nativity,\" Jacob Latimore plays a teen sent from Baltimore to spend Christmas with family in this New York neighborhood.", answer: "What is Harlem?" },
        { value: 600, clue: "In \"Trading Places,\" Eddie Murphy plays this street hustler turned commodities trader.", answer: "Who is Billy Ray Valentine?" },
        { value: 600, clue: "In \"Die Hard,\" this actor plays Argyle, the limo driver.", answer: "Who is De'voreaux White?" }
      ]
    },

    {
      name: "Famous Christmas Quotes",
      clues: [
        { value: 100, clue: "\"Keep the change, ya filthy animal.\" Name the movie.", answer: "What is \"Home Alone\"?" },
        { value: 100, clue: "\"You'll shoot your eye out!\" Name the movie.", answer: "What is \"A Christmas Story\"?" },
        { value: 100, clue: "\"Son of a nutcracker!\" Name the movie.", answer: "What is \"Elf\"?" },
        { value: 200, clue: "\"Bah! Humbug!\" Name the character.", answer: "Who is Ebenezer Scrooge?" },
        { value: 200, clue: "\"God bless us, every one!\" Name the character.", answer: "Who is Tiny Tim?" },
        { value: 200, clue: "\"Every time a bell rings, an angel gets his wings.\" Name the movie.", answer: "What is \"It's a Wonderful Life\"?" },
        { value: 300, clue: "\"That's what Christmas is all about, Charlie Brown.\" Name the character.", answer: "Who is Linus?" },
        { value: 300, clue: "\"Put that cookie down! Now!\" Name the movie.", answer: "What is \"Jingle All the Way\"?" },
        { value: 300, clue: "\"Save the neck for me, Clark.\" Name the movie.", answer: "What is \"National Lampoon's Christmas Vacation\"?" },
        { value: 300, clue: "\"Happy Christmas to all, and to all a good night!\" Name the 1823 poem.", answer: "What is \"A Visit from St. Nicholas\"?" },
        { value: 400, clue: "\"Now I have a machine gun. Ho-ho-ho.\" Name the movie.", answer: "What is \"Die Hard\"?" },
        { value: 400, clue: "\"Seeing isn't believing. Believing is seeing.\" Name the movie.", answer: "What is \"The Santa Clause\"?" },
        { value: 400, clue: "\"Faith is believing in things when common sense tells you not to.\" Name the movie.", answer: "What is \"Miracle on 34th Street\"?" },
        { value: 500, clue: "\"Maybe Christmas,\" he thought, \"doesn't come from a store.\" Name the character.", answer: "Who is the Grinch?" },
        { value: 500, clue: "\"To me, you are perfect.\" These words on a cue card come from this movie.", answer: "What is \"Love Actually\"?" },
        { value: 500, clue: "Maya Angelou read this Christmas poem of hers at the 2005 White House tree lighting.", answer: "What is \"Amazing Peace\"?" },
        { value: 600, clue: "\"Yes, Virginia, there is a Santa Claus.\" This New York Sun editor wrote those words in 1897.", answer: "Who is Francis P. Church?" },
        { value: 600, clue: "\"The days between Christmas and New Year's day are allowed as holidays.\" This abolitionist wrote it in 1845.", answer: "Who is Frederick Douglass?" },
        { value: 600, clue: "On Christmas Eve 1967, this leader delivered \"A Christmas Sermon on Peace\" at Ebenezer Baptist Church.", answer: "Who is Martin Luther King Jr.?" }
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
    { category: "Soul Music", clue: "Donny Hathaway's \"This Christmas\" first came out in 1970 on this Atlantic Records label.", answer: "What is Atco Records?" },
    { category: "Christmas TV", clue: "Boris Karloff narrated the 1966 \"Grinch\" special, but this man sang \"You're a Mean One, Mr. Grinch.\"", answer: "Who is Thurl Ravenscroft?" },
    { category: "Soul Music", clue: "Darlene Love's \"Christmas (Baby Please Come Home)\" first came out on a Phil Spector holiday album released the same day as this tragic November 1963 event.", answer: "What is the assassination of President Kennedy?" },
    { category: "Christmas in Space", clue: "In 1965, the Gemini 6 astronauts played \"Jingle Bells\" on these two small instruments they snuck aboard.", answer: "What are a harmonica and bells?" }
  ]
};
