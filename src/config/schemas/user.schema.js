const userSchema = {
    type: 'object',
    properties: {
        name: { type: 'string', minLength: 3, maxLength: 50},
        email: { type: 'string' },
        contact: { type: 'string' },
    },
    required: ['name', 'email', 'contact'],
    additionalProperties: false,
};

module.exports = userSchema;