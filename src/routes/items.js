const { Router } = require('express');
const { z } = require('zod');
const { getSupabaseForRequest } = require('../lib/supabase');
const { validate } = require('../middleware/validate');
const { createError } = require('../middleware/errorHandler');

const router = Router();

const createItemSchema = z.object({
  name: z.string().trim().min(1).max(200),
});

const listItemsQuerySchema = z.object({
  mine: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => v === 'true'),
});

router.get(
  '/items',
  validate({ query: listItemsQuerySchema }),
  async (req, res, next) => {
    try {
      const supabase = getSupabaseForRequest(req);
      let query = supabase
        .from('items')
        .select('id, name, user_id, created_at')
        .order('created_at', { ascending: false });

      if (req.query.mine) {
        if (!req.user) {
          return next(
            createError(401, 'Authentication required for ?mine=true')
          );
        }
        query = query.eq('user_id', req.user.id);
      }

      const { data, error } = await query;

      if (error) {
        return next(createError(500, 'Failed to fetch items', error.message));
      }

      res.json({ items: data ?? [] });
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/items',
  validate({ body: createItemSchema }),
  async (req, res, next) => {
    try {
      const supabase = getSupabaseForRequest(req);
      const payload = {
        name: req.body.name,
        user_id: req.user?.id ?? null,
      };

      const { data, error } = await supabase
        .from('items')
        .insert(payload)
        .select('id, name, user_id, created_at')
        .single();

      if (error) {
        return next(createError(500, 'Failed to create item', error.message));
      }

      res.status(201).json({ item: data });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
