addLayer("token", {
    name: "token", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "₮", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData(){
        return {
            unlocked: true,
    		points: decimalZero,
            best: decimalZero,
    		coin: {
                points: decimalZero,
                best: decimalZero,
                total: decimalZero,
            },
        }
    },
    color: "#83DD35",
    requires: new Decimal("1e1688"), // Can be a function that takes requirement increases into account
    resource: "token", // Name of prestige currency
    baseResource: "lithium", // Name of resource prestige is based on
    baseAmount() {return player.li.points}, // Get the current amount of baseResource
    type: 'static', // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.003, // Prestige currency exponent
    row: 'side', // Row the layer is in on the tree (0 is the first row)
    coin:{
        gain(){
            return this.init().times(this.mult()).pow(this.exp())
        },
        init(){
            return player.li.points.max(1).log(10000)
        },
        mult(){
            let mult = decimalOne
            return mult
        },
        exp(){
            let exp = new Decimal(3)
            return exp
        },
        
    },
    tabFormat: {
        "Main": {
            content: [
                ["main-display",2],
                ["raw-html",
                function(){ return (player.token.coin.points.gte('1e1000')?'':'You have ') + colorText("h2","#83DD35", format(player.)) + ' coin<br><br>'}
                ],
                'prestige-button',
                'resource-display',
            ],
        },
    },
    upgrades: {
        
    },
    buyables: {
    
    },
    update(diff){
        
    },
    layerShown(){return hasUpgrade('mini', 35)}
})
