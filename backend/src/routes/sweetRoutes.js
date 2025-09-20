
const router = require('express').Router();
const controller = require('../controllers/sweetController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', controller.getSweets);
router.get('/search', controller.searchSweets);
router.post('/', auth, admin, controller.addSweet);
router.put('/:id', auth, admin, controller.updateSweet);
router.delete('/:id', auth, admin, controller.deleteSweet);

router.post('/:id/purchase', auth, controller.purchase);
router.post('/:id/restock', auth, admin, controller.restock);

module.exports = router;
