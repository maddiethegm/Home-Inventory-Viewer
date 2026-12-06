# Winston Logging - Home-Inventory Viewer

## Overview

The Home-Inventory Viewer uses **Winston** for consistent, structured logging across the React frontend application.

## Features

- ✅ **Multi-level logging**: debug, info, warn, error
- ✅ **Pretty console output** with timestamps and colors
- ✅ **File output** with daily rotation (in `logs/` directory)
- ✅ **Debug mode** via `LOG_LEVEL` environment variable
- ✅ **Stack traces** for errors
- ✅ **API call logging** in debug mode

## Usage

### Import and Use Logger

```javascript
// In any component or service file
import { logger } from '../services/logger';

logger.debug('Debug information');
logger.info('Informational message');
logger.warn('Potential issue detected');
logger.error('Error occurred', { userId: '123' });
```

### Using Convenience Methods

```javascript
import { debug, info, warn, error } from '../services/logger';

debug('Short debug message');
info('Info message');
warn('Warning!');
error('Something went wrong!', { code: 500 });
```

## Configuration

### Environment Variables

Create a `.env` file in the Viewer root:

```bash
# Log level: debug | info | warn | error (default: info)
LOG_LEVEL=info

# Node environment
NODE_ENV=development
```

### Debug Mode

To enable detailed logging including API calls:

```bash
export LOG_LEVEL=debug
```

This will show:
- All HTTP request/response details
- Navigation events
- User actions
- Component lifecycle messages

## Log Files

Logs are stored in the `logs/` directory (created automatically):

```bash
# Info logs (general application logs)
./Home-Inventory-Viewer/logs/info.log
./Home-Inventory-Viewer/logs/info-YYYY-MM-DD.log

# Error logs (error-level messages only)
./Home-Inventory-Viewer/logs/error.log
./Home-Inventory-Viewer/logs/error-YYYY-MM-DD.log
```

### Log Rotation Settings

- **Max file size**: 20MB per log file
- **Retention period**: 14 days of logs (7 files for each type)
- **Date pattern**: `YYYY-MM-DD` format

## Best Practices

1. **Use appropriate log levels**:
   - `debug` - Detailed diagnostic info, component rendering details
   - `info` - General application events (login, logout, navigation)
   - `warn` - Potential issues (failed attempts, deprecations)
   - `error` - Actual errors and failures

2. **Include context**: Add metadata to error messages:
   ```javascript
   logger.error('Payment failed', { 
     orderId: '12345', 
     amount: '$99.99',
     errorCode: 'CARD_DECLINED' 
   });
   ```

3. **Avoid logging sensitive data**: Never log passwords, tokens, or PII

4. **Use for debugging, not production monitoring**: For production, consider integrating with services like Sentry, Datadog, or LogRocket

## Migration Notes

**Before this update:**
- Console messages had inconsistent formatting
- No error file logging
- Debug information was difficult to track

**After this update:**
- All console logs go through Winston (colors + file output)
- Error logs are automatically rotated and archived
- Debug mode provides detailed application insights
- Consistent logging across all components

## Integration with API Logs

When debugging API interactions, the logger can show request/response details:

```javascript
logger.info('User logged in successfully'); // Always logs
logger.debug('API response:', response);     // Only in debug mode
logger.error('Failed to fetch items', error); // Error always logs
```
