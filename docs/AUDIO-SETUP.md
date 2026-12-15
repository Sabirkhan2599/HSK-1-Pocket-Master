# Native Chinese audio: setup

HSK Pocket plays real recordings made with Microsoft Azure's neural Mandarin
voices (Xiaochen as the main voice, plus Xiaoxiao, Yunxi and Yunyang in dialogues). We record them **once** and keep
the MP3 files in `public/audio`, so:

- every learner hears the same natural voice, on every phone and computer
- it works in China (the files come from our own site, not from Azure)
- played clips are saved on the device and work offline
- Azure is only used when we record, so it stays free

Anything without a recording (for example new content before you record it)
still uses the browser's voice, so nothing breaks.

## What it costs

About 37,000 Chinese characters for all 2,000 words, 2,000 example sentences,
36 dialogues and 40 stories. Azure's free tier (F0) gives 500,000 characters every month,
so this is free. The free tier is slow (about 20 clips a minute), so the first
full recording takes about 4.5 hours. It runs on GitHub's computers, not yours.

## Step 1: Create the Azure Speech resource (10 minutes, once)

1. Go to https://azure.microsoft.com/free and sign up. Azure asks for a phone
   number and a bank card to check you are a real person. The free tier does
   not charge it.
   Note: the global Azure site does not sell to a mainland China billing
   address. If sign-up refuses your country or card, stop here and tell Claude;
   we can switch the script to a Chinese provider such as Tencent Cloud or
   Volcano Engine instead.
2. Open https://portal.azure.com, click **Create a resource**, search for
   **Speech**, choose **Speech service** (by Microsoft) and click **Create**.
3. Fill in:
   - **Resource group**: Create new, name it `hsk-pocket`
   - **Region**: `East Asia` (any region works)
   - **Name**: for example `hsk-pocket-speech`
   - **Pricing tier**: **Free F0**
4. Click **Review + create**, then **Create**. Wait about a minute, then click
   **Go to resource**.
5. In the left menu open **Keys and Endpoint** (under Resource Management).
   You need two things from this page: **KEY 1** and **Location/Region**
   (it looks like `eastasia`).

Keep the key secret. Do not paste it into chat, code or a document.

## Step 2: Give the key to GitHub (2 minutes, once)

1. Open https://github.com/Sabirkhan2599/HSK-1-Pocket-Master/settings/secrets/actions
2. Click **New repository secret**. Name: `AZURE_SPEECH_KEY`. Secret: paste KEY 1.
   Click **Add secret**.
3. Click **New repository secret** again. Name: `AZURE_SPEECH_REGION`.
   Secret: the region, for example `eastasia`. Click **Add secret**.

GitHub keeps these hidden; nobody (including Claude) can read them back.

## Step 3: Record the audio

GitHub only shows the **Run workflow** button once the workflow is on `main`,
so merge the audio pull request first. That is safe: until clips are
recorded, the app keeps using the browser voice.

1. Open https://github.com/Sabirkhan2599/HSK-1-Pocket-Master/actions/workflows/generate-audio.yml
2. Click **Run workflow** (branch: `main`).
3. First try a small test: type `20` in the **limit** box and run it. After a
   minute or two it saves 20 clips to `public/audio` and Vercel redeploys.
   Open the site, tap the first words in the word list (爱, 八...) and listen.
4. If it sounds good, run it again with **limit** empty. It records everything
   that is missing (about 4.5 hours on the free tier) and saves the files.
   If it stops early, just run it again; it continues where it stopped.

## Adding audio for new content later (stories, grammar...)

New text is listed in `src/data/audioCatalog.ts`. Once it is there, run the
workflow again: only the new text is recorded.

## Running it on your own computer (optional)

```
AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=eastasia bun scripts/generate-audio.ts --limit=20
bun scripts/generate-audio.ts --dry-run   # count what is missing, no key needed
```

## Faster option

If you ever want it in minutes instead of hours, switch the resource's pricing
tier to **Standard S0** and run the workflow with `rpm` set to `300`. At about
US$15 per million characters, all current content costs well under US$1.

## Notes

- Files are named by a short code made from the text (`src/utils/voices.ts`),
  so changing a sentence makes a new file. Run the script with `--prune` to
  delete clips nobody uses any more.
- In dialogues each speaker gets their own voice: women Xiaochen or Xiaoxiao,
  men Yunxi or Yunyang. Names are matched in `src/utils/voices.ts`.
- Microsoft asks apps to be open that the voices are computer generated. The
  app's Me screen says so in small print.
