var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  var places = [
    { name: 'virgina', rating: 5 },
    { name: 'New york', rating: 8 },
    { name: 'jamaica', rating: 9 },
    { name: 'north carolina', rating: 5 },
    { name: 'hawaii', rating: 9 }
  ];
  var myname = "Roberta"
  res.render('index',
     { title: 'Favorite places' ,
      places: places,
      myname: myname
});
});

module.exports = router;
