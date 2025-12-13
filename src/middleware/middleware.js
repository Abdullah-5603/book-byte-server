const allowedQueryParams =
    (allowedParams = null, options = { required: false }) =>
        (req, res, next) => {
            const receivedParams = Object.keys(req.query);

            if (allowedParams === null) {
                if (receivedParams.length > 0) {
                    return res.status(400).json({
                        error: true,
                        message: "This API does not accept query parameters.",
                    });
                }
                return next();
            }

            if (receivedParams.length === 0) {
                if (options.required) {
                    return res.status(400).json({
                        error: true,
                        message: "Missing required query parameters.",
                    });
                }
                return next();
            }

            const invalidParams = receivedParams.filter(
                (p) => !allowedParams.includes(p)
            );

            if (invalidParams.length > 0) {
                return res.status(400).json({
                    error: true,
                    message: "Invalid query parameters.",
                });
            }

            next();
        };

const allowedRouteParams =
    (allowedParams = []) =>
        (req, res, next) => {
            const receivedParams = Object.keys(req.params);

            const invalidParams = receivedParams.filter(
                (p) => !allowedParams.includes(p)
            );

            if (invalidParams.length > 0) {
                return res.status(400).json({
                    error: true,
                    message: "Invalid route parameters.",
                });
            }

            next();
        };

module.exports = {
    allowedQueryParams,
    allowedRouteParams,
};
