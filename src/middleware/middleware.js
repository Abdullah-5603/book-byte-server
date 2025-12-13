const allowedParams =
    (allowedParams = null, options = { required: false }) =>
    (req, res, next) => {
        const receivedParams = Object.keys(req.query);

        // Case 1: No query params allowed at all
        if (allowedParams === null) {
            if (receivedParams.length > 0) {
                return res.status(400).json({
                    error: true,
                    message: "This API does not accept any query parameters.",
                });
            }
            return next();
        }

        // Case 2: Query params are optional but restricted
        if (receivedParams.length === 0) {
            if (options.required === true) {
                return res.status(400).json({
                    error: true,
                    message: "Missing required query parameters.",
                });
            }
            return next();
        }

        // Case 3: Validate allowed query params
        const invalidParams = receivedParams.filter(
            (param) => !allowedParams.includes(param)
        );

        if (invalidParams.length > 0) {
            return res.status(400).json({
                error: true,
                message: "Invalid query parameters.",
            });
        }

        next();
    };

module.exports = {
    allowedParams,
};
