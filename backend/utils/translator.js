const axios = require('axios');
const https = require('https');

// Translation cache to avoid redundant API calls
const translationCache = {};

/**
 * Translate to Hindi using Google Translate via translate-api endpoint
 */
async function translateToHindi(text) {
  try {
    if (!text || text.length === 0) return text;

    const cacheKey = `hi:${text.substring(0, 100)}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }

    // Use Google Translate via vscode-google-translate-api
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(text.substring(0, 500))}`;
    
    const response = await axios.get(url, {
      timeout: 3000,
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    });

    if (response.data && response.data[0]) {
      const translated = response.data[0].map(item => item[0]).join('');
      translationCache[cacheKey] = translated;
      console.log(`✅ Hindi: Google Translate successful`);
      return translated;
    }

    translationCache[cacheKey] = text;
    console.log(`⚠️ Hindi: Translation failed, returning English`);
    return text;
  } catch (error) {
    console.warn(`⚠️ Hindi translation error: ${error.message}`);
    return text;
  }
}

/**
 * Translate to Gujarati using Google Translate via translate-api endpoint
 */
async function translateToGujarati(text) {
  try {
    if (!text || text.length === 0) return text;

    const cacheKey = `gu:${text.substring(0, 100)}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }

    // Use Google Translate via free endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=gu&dt=t&q=${encodeURIComponent(text.substring(0, 500))}`;
    
    const response = await axios.get(url, {
      timeout: 3000,
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    });

    if (response.data && response.data[0]) {
      const translated = response.data[0].map(item => item[0]).join('');
      translationCache[cacheKey] = translated;
      console.log(`✅ Gujarati: Google Translate successful`);
      return translated;
    }

    translationCache[cacheKey] = text;
    console.log(`⚠️ Gujarati: Translation failed, returning English`);
    return text;
  } catch (error) {
    console.warn(`⚠️ Gujarati translation error: ${error.message}`);
    return text;
  }
}

/**
 * Route translation to appropriate language-specific function
 */
async function translateText(text, targetLang) {
  try {
    if (targetLang === 'en' || !text) return text;

    let result;
    if (targetLang === 'hi') {
      result = await Promise.race([
        translateToHindi(text),
        new Promise((resolve) => {
          setTimeout(() => {
            console.warn(`⚠️ Hindi translation timeout (4s)`);
            resolve(text);
          }, 4000);
        })
      ]);
    } else if (targetLang === 'gu') {
      result = await Promise.race([
        translateToGujarati(text),
        new Promise((resolve) => {
          setTimeout(() => {
            console.warn(`⚠️ Gujarati translation timeout (4s)`);
            resolve(text);
          }, 4000);
        })
      ]);
    } else {
      result = text;
    }

    return result;
  } catch (error) {
    console.warn(`⚠️ Translation routing error: ${error.message}`);
    return text;
  }
}

/**
 * Translate articles in parallel with total timeout
 */
async function translateArticles(articles, targetLang) {
  try {
    if (targetLang === 'en' || !articles || articles.length === 0) {
      return articles;
    }

    console.log(`🌐 Translating ${articles.length} articles to ${targetLang}...`);

    // Translate all articles in parallel
    const translationPromise = Promise.all(
      articles.map(async (article) => {
        try {
          const [title, description] = await Promise.all([
            translateText(article.title || '', targetLang),
            translateText(article.description || '', targetLang)
          ]);

          return {
            ...article,
            title: title || article.title,
            description: description || article.description
          };
        } catch (error) {
          console.warn(`⚠️ Article translation error: ${error.message}`);
          return article;
        }
      })
    );

    // Overall timeout: 10 seconds for all translations
    const result = await Promise.race([
      translationPromise,
      new Promise((resolve) => {
        setTimeout(() => {
          console.warn(`⚠️ Translation timeout (10s) - returning articles in English`);
          resolve(articles);
        }, 10000);
      })
    ]);

    console.log(`✅ Articles ready for ${targetLang}`);
    return result;
  } catch (error) {
    console.error(`❌ Bulk translation error: ${error.message}`);
    return articles;
  }
}

module.exports = {
  translateText,
  translateArticles
};
