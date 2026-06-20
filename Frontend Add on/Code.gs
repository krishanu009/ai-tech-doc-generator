// Replace this URL with your ngrok URL or deployment URL
// Example: "https://<your-ngrok-id>.ngrok-free.app"
const BACKEND_URL = "http://localhost:8000"; // Note: localhost will not work from Google's servers without ngrok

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
function generateSection(sectionName, projectData) {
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
