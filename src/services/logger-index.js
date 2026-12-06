// Logger Utilities - Exported Interface for Viewer
// This provides a clean, centralized export for logging utilities

module.exports = {
  // Main viewer logger instance
  logger: require('./logger').logger,
  
  // Convenience methods
  debug: require('./logger').debug,
  info: require('./logger').info,
  warn: require('./logger').warn,
  error: require('./logger').error,
  
  // API call logging (debug mode)
  logApiCall: require('./logger').logApiCall,
};