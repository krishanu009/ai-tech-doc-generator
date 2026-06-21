// Replace this URL with your ngrok URL or deployment URL
// Example: "https://<your-ngrok-id>.ngrok-free.app"
const BACKEND_URL = "https://tissue-harmonica-ramble.ngrok-free.dev"; // Note: localhost will not work from Google's servers without ngrok

/**
 * Creates a menu entry in the Google Docs UI when the document is opened.
 */
function onOpen() {
  DocumentApp.getUi()
    .createMenu('TDD Generator')
    .addItem('Open Sidebar', 'showSidebar')
    .addToUi();
}

/**
 * Opens a sidebar in the document containing the add-on's user interface.
 */
function showSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('Sidebar')
      .setTitle('TDD Generator')
      .setWidth(300);
  DocumentApp.getUi().showSidebar(html);
}

/**
 * Calls the backend to create a new project.
 * @param {Object} projectData - The data collected from the form
 * @returns {Object} The backend response
 */
function createProject(projectData) {
  const url = `${BACKEND_URL}/projects/`;
  
  const payload = {
    project_name: projectData.project_name || null,
    source_system: projectData.source_system || null,
    target_system: projectData.target_system || null,
    authentication: projectData.authentication || null,
    retry_strategy: projectData.retry_strategy || null
  };
  
  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };
  
  try {
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseText = response.getContentText();
    
    if (responseCode >= 200 && responseCode < 300) {
      return JSON.parse(responseText);
    } else {
      throw new Error(`Backend Error (${responseCode}): ${responseText}`);
    }
  } catch (e) {
    throw new Error(`Failed to communicate with backend: ${e.message}`);
  }
}

/**
 * Calls the backend to generate a specific section based on project data.
 * @param {string} sectionName - The name of the section to generate (e.g., 'Authentication')
 * @param {Object} projectData - The data collected from the form
 * @returns {string} The generated text from the backend
 */
function getAllSections() {
  const url = `${BACKEND_URL}/projects/get_all_section`;
  
  const options = {
    method: 'get',
    headers: {
      'ngrok-skip-browser-warning': 'true'
    },
    muteHttpExceptions: true
  };
  
  try {
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseText = response.getContentText();
    
    if (responseCode >= 200 && responseCode < 300) {
      return JSON.parse(responseText);
    } else {
      throw new Error(`Backend Error (${responseCode}): ${responseText}`);
    }
  } catch (e) {
    throw new Error(`Failed to fetch sections: ${e.message}`);
  }
}

/**
 * Calls the backend to generate a specific section based on project data.
 * @param {string} sectionName - The name of the section to generate (e.g., 'Authentication')
 * @param {Object} projectData - The data collected from the form
 * @returns {string} The generated text from the backend
 */
function generateSection(sectionName, projectData) {
  try {
    const headers = getDocumentHeaders();
    console.log("Generating section: " + sectionName, "Available headers:", headers);
    Logger.log("Generating section: " + sectionName + ". Available headers: " + JSON.stringify(headers));
  } catch (e) {
    console.error("Failed to log headers", e);
  }

  const url = `${BACKEND_URL}/projects/generate_section`;
  
  const payload = {
    section_name: sectionName,
    project_data: projectData
  };
  
  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true // Useful for debugging
  };
  
  try {
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseText = response.getContentText();
    
    if (responseCode >= 200 && responseCode < 300) {
      const data = JSON.parse(responseText);
      // Assuming the backend returns the generated text directly or inside a field
      // Adapt this depending on what your backend actually returns.
      return data;
    } else {
      throw new Error(`Backend Error (${responseCode}): ${responseText}`);
    }
  } catch (e) {
    throw new Error(`Failed to communicate with backend: ${e.message}`);
  }
}

/**
 * Inserts the generated text at the current cursor location in the document.
 * @param {string} text - The text to insert
 */
function insertTextAtCursor(text) {
  const doc = DocumentApp.getActiveDocument();
  const cursor = doc.getCursor();
  
  if (cursor) {
    // Attempt to insert text at the cursor position
    cursor.insertText(text);
  } else {
    // If no cursor is found, append it to the end of the document body
    doc.getBody().appendParagraph(text);
  }
}

/**
 * Inserts text under a specific header by matching the section name.
 * @param {string} text - The text to insert.
 * @param {string} headerName - The section name to look for.
 */
function insertTextUnderHeader(text, headerName) {
  const doc = DocumentApp.getActiveDocument();
  const body = doc.getBody();
  
  if (!body) return;
  
  const paragraphs = body.getParagraphs();
  
  function normalize(s) {
    return (s || "").replace(/[^a-zA-Z]/g, '').toLowerCase();
  }
  
  const targetNorm = normalize(headerName);
  let targetParagraph = null;
  
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    if (p.getHeading() !== DocumentApp.ParagraphHeading.NORMAL) {
      const hText = normalize(p.getText());
      // Match if one contains the other and length > 3 to avoid false positives on tiny headers
      if (hText && targetNorm && (hText.includes(targetNorm) || targetNorm.includes(hText))) {
        targetParagraph = p;
        break;
      }
    }
  }
  
  if (targetParagraph) {
    const index = body.getChildIndex(targetParagraph);
    body.insertParagraph(index + 1, text);
  } else {
    // Fallback: if not found, just insert at cursor
    insertTextAtCursor("--- Generated for " + headerName + " ---\n" + text);
  }
}

/**
 * Retrieves all headers in the document, their level, order, and the content inside them.
 * @returns {Array<Object>} An array of header objects.
 */
function getDocumentHeaders() {
  const doc = DocumentApp.getActiveDocument();
  const body = doc.getBody();
  
  if (!body) {
    return [];
  }
  
  const paragraphs = body.getParagraphs();
  
  const headersList = [];
  let currentHeader = null;
  
  for (let i = 0; i < paragraphs.length; i++) {
    const paragraph = paragraphs[i];
    const heading = paragraph.getHeading();
    
    // Check if the paragraph is a heading (HEADING1, HEADING2, etc., TITLE, SUBTITLE)
    if (heading !== DocumentApp.ParagraphHeading.NORMAL) {
      // If we already have a currentHeader, it means we've collected its content
      if (currentHeader) {
        headersList.push(currentHeader);
      }
      
      currentHeader = {
        text: paragraph.getText().trim(),
        level: heading.toString(),
        order: headersList.length + 1,
        hasContent: false,
        content: ""
      };
    } else {
      // It's a normal paragraph (content)
      if (currentHeader) {
        const text = paragraph.getText().trim();
        if (text.length > 0) {
          currentHeader.hasContent = true;
          currentHeader.content += (currentHeader.content.length > 0 ? "\n" : "") + text;
        }
      }
    }
  }
  
  // Push the last header if it exists
  if (currentHeader) {
    headersList.push(currentHeader);
  }
  
  return headersList;
}

/**
 * Gets the closest header text above the current cursor position.
 * @returns {string|null} The text of the header, or null if not found.
 */
function getHeaderAboveCursor() {
  const doc = DocumentApp.getActiveDocument();
  const cursor = doc.getCursor();
  
  if (!cursor) {
    return null;
  }
  
  let element = cursor.getElement();
  
  while (element) {
    if (element.getType() === DocumentApp.ElementType.PARAGRAPH) {
      let p = element.asParagraph();
      if (p.getHeading() !== DocumentApp.ParagraphHeading.NORMAL) {
        return p.getText().trim();
      }
    }
    
    let prev = element.getPreviousSibling();
    if (prev) {
      element = prev;
    } else {
      let parent = element.getParent();
      if (parent && parent.getType() !== DocumentApp.ElementType.BODY && parent.getType() !== DocumentApp.ElementType.DOCUMENT) {
        element = parent;
      } else {
        element = null;
      }
    }
  }
  
  return null;
}
