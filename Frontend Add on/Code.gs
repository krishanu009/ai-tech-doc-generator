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
 * Applies horizontal alignment to an element.
 */
function applyAlignment(element, alignString) {
  if (!alignString || !element.setAlignment) return;
  const alignUpper = alignString.toUpperCase();
  if (alignUpper === 'JUSTIFY') element.setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
  else if (alignUpper === 'CENTER') element.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  else if (alignUpper === 'RIGHT') element.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);
  else if (alignUpper === 'LEFT') element.setAlignment(DocumentApp.HorizontalAlignment.LEFT);
}

/**
 * Parses simple Markdown (Bold and Inline Code) natively in Google Docs.
 */
function applyMarkdownFormatting(element) {
  const textElement = element.editAsText();
  
  // Bold: **text**
  let found = textElement.findText("\\*\\*[^*]+\\*\\*");
  while (found) {
    const start = found.getStartOffset();
    const end = found.getEndOffsetInclusive();
    
    // Apply bold to the entire match first
    textElement.setBold(start, end, true);
    
    // Delete trailing **
    textElement.deleteText(end - 1, end);
    // Delete leading **
    textElement.deleteText(start, start + 1);
    
    found = textElement.findText("\\*\\*[^*]+\\*\\*");
  }

  // Inline Code: `text`
  found = textElement.findText("`[^`]+`");
  while (found) {
    const start = found.getStartOffset();
    const end = found.getEndOffsetInclusive();
    
    textElement.setFontFamily(start, end, "Consolas");
    textElement.setBackgroundColor(start, end, "#f1f3f4");
    
    // Delete trailing `
    textElement.deleteText(end, end);
    // Delete leading `
    textElement.deleteText(start, start);
    
    found = textElement.findText("`[^`]+`");
  }
}

/**
 * Parses text line by line and inserts Paragraphs and ListItems with appropriate formatting.
 */
function insertTextElements(container, insertIndex, text, prefs) {
  const lines = text.split('\n');
  let currentIndex = insertIndex;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();
    
    // Match bullet points with optional leading spaces: e.g., "  * " or "- "
    const listMatch = line.match(/^(\s*)([-*])\s+(.*)/);
    
    if (listMatch) {
      const spaces = listMatch[1].length;
      const listItemText = listMatch[3];
      
      // Calculate nesting level (assuming 2 to 4 spaces per indent level)
      let nestingLevel = Math.floor(spaces / 2);
      if (nestingLevel > 8) nestingLevel = 8; // Google Docs limits nesting to 8
      
      let listItem;
      if (currentIndex >= container.getNumChildren()) {
        listItem = container.appendListItem(listItemText);
      } else {
        listItem = container.insertListItem(currentIndex, listItemText);
      }
      
      listItem.setGlyphType(DocumentApp.GlyphType.BULLET);
      listItem.setNestingLevel(nestingLevel);
      
      if (prefs && prefs.textAlign) applyAlignment(listItem, prefs.textAlign);
      applyMarkdownFormatting(listItem);
      
      currentIndex++;
    } else {
      if (trimmedLine.length > 0) {
        let p;
        if (currentIndex >= container.getNumChildren()) {
          p = container.appendParagraph(trimmedLine); // using trimmed line for regular paragraphs
        } else {
          p = container.insertParagraph(currentIndex, trimmedLine);
        }
        
        if (prefs && prefs.textAlign) applyAlignment(p, prefs.textAlign);
        applyMarkdownFormatting(p);
        
        currentIndex++;
      }
    }
  }
}

/**
 * Inserts the generated text at the current cursor location in the document.
 * @param {string} text - The text to insert
 * @param {Object} prefs - Preferences like textAlign and insertType
 */
function insertTextAtCursor(text, prefs) {
  const doc = DocumentApp.getActiveDocument();
  const cursor = doc.getCursor();
  
  if (cursor) {
    let element = cursor.getElement();
    
    // Traverse up to find a block-level element (Paragraph or ListItem)
    while (element && element.getType() !== DocumentApp.ElementType.PARAGRAPH && element.getType() !== DocumentApp.ElementType.LIST_ITEM) {
      element = element.getParent();
    }
    
    if (element) {
      const container = element.getParent();
      const index = container.getChildIndex(element);
      try {
        insertTextElements(container, index + 1, text, prefs);
      } catch (e) {
        // Fallback for unsupported containers
        cursor.insertText("\n" + text);
      }
    } else {
      cursor.insertText(text);
    }
  } else {
    // If no cursor is found, append it to the end of the document body
    const body = doc.getBody();
    insertTextElements(body, body.getNumChildren(), text, prefs);
  }
}

/**
 * Inserts text under a specific header by matching the section name.
 * @param {string} text - The text to insert.
 * @param {string} headerName - The section name to look for.
 * @param {Object} prefs - Preferences including headerLevel, textAlign, insertType.
 */
function insertTextUnderHeader(text, headerName, prefs) {
  const doc = DocumentApp.getActiveDocument();
  const body = doc.getBody();
  
  if (!body) return;
  
  const paragraphs = body.getParagraphs();
  
  function normalize(s) {
    return (s || "").replace(/[^a-zA-Z]/g, '').toLowerCase();
  }
  
  const targetNorm = normalize(headerName);
  let targetParagraph = null;
  const headerLevel = prefs ? prefs.headerLevel : null;
  
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const heading = p.getHeading();
    if (heading !== DocumentApp.ParagraphHeading.NORMAL) {
      const hText = normalize(p.getText());
      // Match if one contains the other and length > 3 to avoid false positives on tiny headers
      if (hText && targetNorm && (hText.includes(targetNorm) || targetNorm.includes(hText))) {
        if (headerLevel) {
          if (heading.toString() === headerLevel) {
            targetParagraph = p;
            break;
          }
        } else {
          targetParagraph = p;
          break;
        }
      }
    }
  }
  
  if (targetParagraph) {
    const container = targetParagraph.getParent();
    let insertIndex = container.getChildIndex(targetParagraph) + 1;
    const numChildren = container.getNumChildren();
    
    // Skip past existing content (paragraphs, tables, lists) under this header
    while (insertIndex < numChildren) {
      const child = container.getChild(insertIndex);
      const type = child.getType();
      
      if (type === DocumentApp.ElementType.PARAGRAPH) {
        const p = child.asParagraph();
        const heading = p.getHeading();
        // If we hit the next heading, stop skipping
        // Ignore empty headings which are often just formatting artifacts (e.g. an empty line before a table)
        if (heading !== DocumentApp.ParagraphHeading.NORMAL && p.getText().trim() !== "") {
          break;
        }
      }
      insertIndex++;
    }
    
    insertTextElements(container, insertIndex, text, prefs);
  } else {
    // Fallback: if not found, just insert at cursor
    insertTextAtCursor("--- Generated for " + headerName + " ---\n" + text, prefs);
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
