A Japanese-English dictionary built for language learners, in the spirit of jisho.org and drawn from open linguistic datasets.

In my language learning journey, jisho.org (webapp) and shirabe jisho (ios app) as well as anki and yomitan have been fundamental to finding & learning new vocabulary. The difficulty in using them for me has always been a lack of unity in the experience.

If I wanted to learn new vocabulary through a novel I'm reading, I would take a photo with google translate (to get a copyable text) then paste that into Jisho.org, use Yomitan to save that into my Anki deck. Which is relatively effective, however those tiny barriers add up and I get in my own way of progress for the sake of vocabulary mining. When in some cases, simply reading and trying to figure out the meaning from context on my own without consulting a dictionary is also a very strong way to get familiar with the language—especially with books that are matched to my level that introduce words initially with furigana.

There are already similar tools: Mekuru for android, MaruReader, Yomiomi, Yomiwa (ocr), but some have too many paywalls, and others are just difficult to use.

So, there were some issues in the primary resource → saved vocabulary pipelines (OCR, yomitan integration), matching my level to new primary resources, ease of use of different tools, and pricing of those tools. As such, I set out to create my own version of those applications to boost my learning—not only in language learning, but also to deepen my knowledge of software architecture and the software/product development life cycle.

The first step of creating such a multi-functional application is to first create the basis that allows for those possibilities, and so I made the dictionary.

This project started in the early portion of my masters program, when I had yet to learn software architecture. As a result, my first architectural designs were poor, although my current ones are more structurally sound. Here is my first diagram:
![First Architectural Diagram (April 2026)](images/initial_architecture_diagram.png)

Take a good look. What are this design's strengths? What are its weaknesses? It's a simple modular architecture enabling extensibility & maintainability.

However, the flaw with this design is not the fact I was using a component-based design, but rather that my domain knowledge (of the Japanese language), although extensive, had not yet been thoroughly connected to my (at the time) lacking system design knowledge. The fact that there was no "search" or "ranking" module for the user's search results show this. What's worse is that this is only my first draft.

Yet despite being my first draft, I ended up implementing this version of the application (using AI of course). Due to my lacking knowledge of dictionaries and search ranking systems, the performance as well as the accuracy of the search results was disappointing at best (May 2026).

![Bad search results "apple" for first dictionary application](images/memorajisho1.png 'w=15rem gap=2rem')
![Bad search results "water" for first dictionary application](images/memorajisho2.png 'w=15rem')

While naive in my initial designs, it's precisely this forward-facing initiative that is vital to learning.

![Updated Container Diagram](images/container_diagram_v3.JPG 'w=40rem')

This is more "zoomed out" looking at a bigger scale. I realized that manually updating the dictionary from upstream resources would be difficult and so the "updater component" came to be. "API Backend" (now "japanese-dictionary-services") includes now all the business logic: the parsing, normalization, searching, ranking, lists, and other features I had not thought up at the time.

What I have currently doesn't differ too much from this initial container diagram I had drafted.

![Latest Container Diagram](images/container.png)

Now, to a more concrete look at what we've created. Here's what the application looks like:

![The dictionary's home page: a search box under the 辞 logo, with the word of the day, 写生 (sketching), below it](images/home.jpg)

Search works across vocabulary, kanji, names and example sentences, in English, romaji, kana, kanji and inflected forms. (notice how results are accurate now)

![Search results for "apple": vocabulary entries such as 林檎, アップル and りんご飴 with their meanings, the matching kanji on the right, and the search-options menu open](images/search-options.jpg)

Kanji you can't type can be found by radical or drawn by hand.

![The radical picker: radicals grouped by stroke count, with matching kanji listed at the top](images/radical-picker.jpg)

Because I was indecisive in the color palette, I allow the user to select between different color combinations, of course alongside the beloved dark mode.

![The accent colour menu open on a word entry, offering Crimson, Diamine Green, Rosolanc Purple, Antwarp Blue, Ochre Red and Carmine Red](images/accent-colours.jpg)

![The "apple" search results in the dark theme](images/dark-results.jpg)

Learners can keep personal vocabulary lists and move them to and from Anki.

![The My lists page in the dark theme, showing a JLPT N1 words list with 3038 entries and buttons to create, back up and restore lists](images/dark-lists.jpg)

![A list's export page: choosing which fields go on the front and back of each card, with Export CSV, Export TSV and Export Anki deck buttons above the list's words](images/list-export.jpg)

The current functionality becomes the strong foundation that will allow me to add the other features I have in mind.
While the project is only past its first phase, I've gained profound knowledge in databases, search ranking, parsing & normalization, and the power of upgrading my personal development workflows.

Questions? [Get in touch](/#contact).
