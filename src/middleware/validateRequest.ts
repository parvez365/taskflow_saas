import { z } from 'zod'
import { NextFunction, Request, Response } from 'express'

export const validateRequest = (Schema: z.ZodType) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const result = await Schema.safeParseAsync(req.body)
        if (!result.success) {
            res.status(400).json({
                success: false,
                message: result.error.issues[0]?.message ?? "Validation failed",
                error: z.flattenError(result.error)
            })
            return
        }

        req.body = result.data
        next()
    }
}