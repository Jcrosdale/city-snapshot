const express = require("express")
const usersRouter = express.Router();
const { ensureAuth } = require('../middleware/auth')

router.get('/', ensureAuth, )

router.post('/createTask', )

router.put('/markDone', )

router.put('markPending', )

router.delete('/deleteTodo', )

module.exports = router