/**
 * StickerShuttle File Upload Component
 * A modern drag-and-drop file upload component for StickerShuttle
 */

class FileUploadComponent {
  constructor(container, options = {}) {
    this.container =
      typeof container === "string"
        ? document.querySelector(container)
        : container;

    if (!this.container) {
      console.error("File upload container not found");
      return;
    }

    // Default options
    this.options = Object.assign(
      {
        maxFiles: 5,
        maxFileSize: 10 * 1024 * 1024, // 10MB
        acceptedFileTypes: [
          "image/jpeg",
          "image/png",
          "image/gif",
          "application/pdf",
        ],
        uploadUrl: "/upload",
        onFileAdded: null,
        onFileRemoved: null,
        onFileUploaded: null,
        onError: null,
      },
      options
    );

    // State
    this.files = [];
    this.uploadQueue = [];

    // Create component
    this.render();
    this.attachEventListeners();
  }

  render() {
    // Create the component HTML
    this.container.innerHTML = `
      <div class="upload-container">
        <div class="drop-zone" id="dropZone">
          <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          <h3>Drag & Drop Your Files</h3>
          <div class="browse-files-btn">
            <p>or <span class="browse-text">click to browse your files</span></p>
          </div>
          <p class="small">Accepted file types: JPG, PNG, GIF, PDF</p>
          <p class="small">Max file size: 10MB</p>
          <input type="file" id="fileInput" multiple style="display: none;">
        </div>
        
        <div class="file-list" id="fileList"></div>
        
        <div class="upload-actions" id="uploadActions" style="display: none;">
          <button class="upload-button" id="uploadButton">
            <span>Upload Files</span>
          </button>
          <button class="clear-all" id="clearAllButton">Clear All</button>
        </div>
      </div>
    `;

    // Store references to elements
    this.dropZone = this.container.querySelector("#dropZone");
    this.fileInput = this.container.querySelector("#fileInput");
    this.fileList = this.container.querySelector("#fileList");
    this.uploadActions = this.container.querySelector("#uploadActions");
    this.uploadButton = this.container.querySelector("#uploadButton");
    this.clearAllButton = this.container.querySelector("#clearAllButton");
  }

  attachEventListeners() {
    // Drag and drop events
    this.dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.dropZone.classList.add("dragging");
    });

    this.dropZone.addEventListener("dragleave", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.dropZone.classList.remove("dragging");
    });

    this.dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.dropZone.classList.remove("dragging");

      const files = e.dataTransfer.files;
      this.handleFiles(files);
    });

    // Click to upload
    this.dropZone.addEventListener("click", (e) => {
      // We'll let the browse text handler take care of clicks on it
      if (e.target.classList.contains("browse-text")) {
        return;
      }
      e.preventDefault();
      this.fileInput.click();
    });

    // Specific handler for the browse text
    const browseText = this.dropZone.querySelector(".browse-text");
    if (browseText) {
      browseText.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.fileInput.click();
      });
    }

    this.fileInput.addEventListener("change", (e) => {
      this.handleFiles(e.target.files);
      // Reset the file input value to allow selecting the same file again
      // This is useful if a user selects a file, removes it, then wants to select it again
      e.target.value = "";
    });

    // Upload button
    this.uploadButton.addEventListener("click", () => {
      this.uploadFiles();
    });

    // Clear all button
    this.clearAllButton.addEventListener("click", () => {
      this.clearAllFiles();
    });
  }

  handleFiles(fileList) {
    if (!fileList || fileList.length === 0) return;

    // Check if adding these files would exceed the maximum
    if (this.files.length + fileList.length > this.options.maxFiles) {
      this.showError(
        `You can only upload a maximum of ${this.options.maxFiles} files.`
      );
      return;
    }

    Array.from(fileList).forEach((file) => {
      // Validate file type
      if (!this.options.acceptedFileTypes.includes(file.type)) {
        this.showError(`File type ${file.type} is not supported.`);
        return;
      }

      // Validate file size
      if (file.size > this.options.maxFileSize) {
        this.showError(
          `File ${file.name} is too large. Maximum size is ${this.formatSize(
            this.options.maxFileSize
          )}.`
        );
        return;
      }

      // Create a unique ID for the file
      const fileId = `file-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`;

      // Add file to our array
      this.files.push({
        id: fileId,
        file: file,
        progress: 0,
        status: "pending",
      });

      // Add file to the UI
      this.addFileToUI(fileId, file);

      // Callback
      if (typeof this.options.onFileAdded === "function") {
        this.options.onFileAdded(file);
      }
    });

    // Show upload actions if we have files
    if (this.files.length > 0) {
      this.uploadActions.style.display = "flex";
    }
  }

  addFileToUI(fileId, file) {
    const fileElement = document.createElement("div");
    fileElement.className = "file-item";
    fileElement.dataset.id = fileId;

    // Determine file icon and preview based on file type
    let previewHTML = "";
    let fileIcon = "";

    if (file.type.startsWith("image/")) {
      previewHTML = `<div class="file-thumbnail">
        <img src="${URL.createObjectURL(file)}" alt="${file.name}">
      </div>`;
      fileIcon = `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
      </svg>`;
    } else if (file.type === "application/pdf") {
      previewHTML = `<div class="file-thumbnail">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      </div>`;
      fileIcon = `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
      </svg>`;
    } else {
      previewHTML = `<div class="file-thumbnail">
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
          <polyline points="13 2 13 9 20 9"></polyline>
        </svg>
      </div>`;
      fileIcon = `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
        <polyline points="13 2 13 9 20 9"></polyline>
      </svg>`;
    }

    fileElement.innerHTML = `
      ${previewHTML}
      <div class="file-info">
        <div class="file-name">
          ${fileIcon}
          <h4 title="${file.name}">${file.name}</h4>
        </div>
        <div class="file-details">
          <span>${this.formatSize(file.size)}</span>
          <span>Pending</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 0%"></div>
        </div>
      </div>
      <button class="remove-button" data-id="${fileId}">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;

    // Add remove event listener
    const removeButton = fileElement.querySelector(".remove-button");
    removeButton.addEventListener("click", (e) => {
      e.stopPropagation();
      this.removeFile(fileId);
    });

    // Add to the DOM
    this.fileList.appendChild(fileElement);
  }

  removeFile(fileId) {
    // Find the file in our array
    const fileIndex = this.files.findIndex((f) => f.id === fileId);
    if (fileIndex === -1) return;

    const file = this.files[fileIndex];

    // Remove from array
    this.files.splice(fileIndex, 1);

    // Remove from UI
    const fileElement = this.fileList.querySelector(`[data-id="${fileId}"]`);
    if (fileElement) {
      this.fileList.removeChild(fileElement);
    }

    // Hide upload actions if no files left
    if (this.files.length === 0) {
      this.uploadActions.style.display = "none";
    }

    // Callback
    if (typeof this.options.onFileRemoved === "function") {
      this.options.onFileRemoved(file.file);
    }

    // Since we've removed a file, let's make sure the file input is reset
    // This helps when users try to select the same file again
    this.fileInput.value = "";
  }

  clearAllFiles() {
    // Clear the files array
    this.files = [];

    // Clear the UI
    this.fileList.innerHTML = "";

    // Hide upload actions
    this.uploadActions.style.display = "none";

    // Reset file input
    this.fileInput.value = "";
  }

  uploadFiles() {
    if (this.files.length === 0) return;

    // Filter out files that are already uploading or completed
    const pendingFiles = this.files.filter((f) => f.status === "pending");

    pendingFiles.forEach((fileObj) => {
      this.uploadFile(fileObj);
    });
  }

  uploadFile(fileObj) {
    // Update status
    fileObj.status = "uploading";

    // Get DOM elements
    const fileElement = this.fileList.querySelector(
      `[data-id="${fileObj.id}"]`
    );
    const progressFill = fileElement.querySelector(".progress-fill");
    const statusElement = fileElement.querySelector(
      ".file-details span:last-child"
    );

    // Update UI
    progressFill.classList.add("uploading");
    statusElement.textContent = "Uploading...";

    // In a real implementation, you would use XMLHttpRequest or fetch to upload the file
    // This is a simulated upload for demonstration purposes
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      fileObj.progress = progress;

      progressFill.style.width = `${progress}%`;

      if (progress >= 100) {
        clearInterval(interval);
        this.completeUpload(fileObj);
      }
    }, 200);

    // For demonstration purposes - in a real implementation you would use this:
    /*
    const formData = new FormData();
    formData.append('file', fileObj.file);
    
    const xhr = new XMLHttpRequest();
    xhr.open('POST', this.options.uploadUrl, true);
    
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const progress = Math.round((e.loaded / e.total) * 100);
        fileObj.progress = progress;
        progressFill.style.width = `${progress}%`;
      }
    });
    
    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        this.completeUpload(fileObj);
      } else {
        this.failUpload(fileObj, xhr.statusText);
      }
    });
    
    xhr.addEventListener('error', () => {
      this.failUpload(fileObj, 'Network error');
    });
    
    xhr.send(formData);
    */
  }

  completeUpload(fileObj) {
    // Update status
    fileObj.status = "complete";

    // Get DOM elements
    const fileElement = this.fileList.querySelector(
      `[data-id="${fileObj.id}"]`
    );
    const progressFill = fileElement.querySelector(".progress-fill");
    const statusElement = fileElement.querySelector(
      ".file-details span:last-child"
    );
    const thumbnailElement = fileElement.querySelector(".file-thumbnail");

    // Update UI
    progressFill.classList.remove("uploading");
    progressFill.classList.add("complete");
    statusElement.textContent = "Uploaded";

    // Add checkmark to thumbnail
    const checkmark = document.createElement("div");
    checkmark.className = "check";
    checkmark.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" width="12" height="12">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>`;
    thumbnailElement.appendChild(checkmark);

    // Callback
    if (typeof this.options.onFileUploaded === "function") {
      this.options.onFileUploaded(fileObj.file);
    }
  }

  failUpload(fileObj, errorMessage) {
    // Update status
    fileObj.status = "error";

    // Get DOM elements
    const fileElement = this.fileList.querySelector(
      `[data-id="${fileObj.id}"]`
    );
    const progressFill = fileElement.querySelector(".progress-fill");
    const statusElement = fileElement.querySelector(
      ".file-details span:last-child"
    );

    // Update UI
    progressFill.style.width = "100%";
    progressFill.style.backgroundColor = "#ef4444";
    statusElement.textContent = "Failed";
    statusElement.style.color = "#ef4444";

    // Show error message
    this.showError(`Failed to upload ${fileObj.file.name}: ${errorMessage}`);

    // Callback
    if (typeof this.options.onError === "function") {
      this.options.onError(fileObj.file, errorMessage);
    }
  }

  showError(message) {
    // Create error message element
    const errorElement = document.createElement("div");
    errorElement.className = "error-message";
    errorElement.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
      ${message}
    `;

    // Insert at the top of the component
    this.container.insertBefore(errorElement, this.container.firstChild);

    // Remove after 5 seconds
    setTimeout(() => {
      if (errorElement.parentNode) {
        errorElement.parentNode.removeChild(errorElement);
      }
    }, 5000);
  }

  formatSize(bytes) {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Find all upload components on the page
  const uploadContainers = document.querySelectorAll(".file-upload-component");

  uploadContainers.forEach((container) => {
    // Get options from data attributes if needed
    // const maxFiles = parseInt(container.dataset.maxFiles) || 5;

    // Initialize the component
    new FileUploadComponent(container, {
      // Custom options can be passed here
      onFileUploaded: (file) => {
        console.log("File uploaded:", file.name);
        // You can add additional actions here when a file is uploaded
      },
    });
  });
});
