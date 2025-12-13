const userSchema = require("../config/schemas/user.schema");

function validateUserSchema(data) {
    // Check required fields
    if (userSchema.required && Array.isArray(userSchema.required)) {
        for (const field of userSchema.required) {
            if (data[field] === undefined || data[field] === null || data[field] === '') {
                return `${field} is required`;
            }
        }
    }

    // Check properties
    if (userSchema.properties) {
        for (const [field, rules] of Object.entries(userSchema.properties)) {
            const value = data[field];
            if (value !== undefined && value !== null) {
                // Type check
                if (rules.type) {
                    const type = typeof value;
                    if (rules.type === 'string' && type !== 'string') {
                        return `${field} must be a string`;
                    }
                    if (rules.type === 'number' && type !== 'number') {
                        return `${field} must be a number`;
                    }
                }

                // String length check
                if (rules.type === 'string') {
                    if (rules.minLength && value.length < rules.minLength) {
                        return `${field} must be at least ${rules.minLength} characters`;
                    }
                    if (rules.maxLength && value.length > rules.maxLength) {
                        return `${field} must be at most ${rules.maxLength} characters`;
                    }
                }
            }
        }
    }

    // Check for additional properties
    if (userSchema.additionalProperties === false) {
        for (const key of Object.keys(data)) {
            if (!userSchema.properties.hasOwnProperty(key)) {
                return `Property '${key}' is not allowed`;
            }
        }
    }

    // No errors
    return null;
}

module.exports = {
    validateUserSchema
};
