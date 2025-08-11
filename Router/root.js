const express = require('express')
const router = express.Router()
const path = require('path')


router.get('/(.html)?', (req,res) => {
    /*   res.sendFile('./views/index.html',{root:__dirname}) */
      res.sendFile(path.join(__dirname, '..', 'views', 'index.html'))
  })
  
  router.get('/new-page(.html)?', (req,res) => {
    /*   res.sendFile('./views/index.html',{root:__dirname}) */
      res.sendFile(path.join(__dirname, '..', 'views', 'new-page.html'))
  })
  router.get('/old-page(.html)?', (req,res) => {
    /*   res.sendFile('./views/index.html',{root:__dirname}) */
      res.redirect(path.join(301, '/new-page.html')) //302 by default
  })


  module.exports = router