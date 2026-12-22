ALU'S BIRTHDAY WEBSITE — QUICK START

1. Open VS Code.
2. Choose File > Open Folder…
3. Select the folder named alu_birthday_website (after unzipping it).
4. In the left sidebar, click index.html.
5. To preview: easiest is to double-click index.html in Finder. It opens in your browser.
   Optional: in VS Code, install the "Live Server" extension, then right-click index.html
   and choose "Open with Live Server".

PERSONALISE IT
- Change the birthday letter and captions directly in index.html.
- The opening name (Alu), sender name (Shrobie), and messages are plain text in index.html.
- Add your photos: copy image files into the images folder. Then replace a placeholder div in
  index.html with, for example:
  <img class="your-photo" src="images/photo1.jpg" alt="A favourite memory">
  You can add this CSS to style.css:
  .your-photo { width:100%; height:150px; object-fit:cover; }

PUBLISH IT
When you're happy with it, you can publish the folder using Netlify Drop:
https://app.netlify.com/drop
Sign in/create an account, then drag the unzipped alu_birthday_website folder onto the page.
Netlify will give you a shareable website link.

The fonts load from Google Fonts, so an internet connection is needed for those fonts.
