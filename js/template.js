//buyables
/*11: {
            title: "",
            unlocked() {
                return hasUpgrade('', 11)
            },
            base(){
                let base = new Decimal(0)
                return base
            },
            cost(x) {
                return this.base().add(new Decimal(0).times(x.pow(1)))
            },
            display() {
                return
            },
            canAfford() {
                let can = decimalZero.gte(this.cost())
                return can
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(this.buyamt()))
            },
            bulk(){
                let bulk = decimalOne
                return bulk
            },
            buyamt(max=false){
                let amt = this.maxamt().sub(getBuyableAmount(this.layer, this.id))
                if(!max)amt = amt.min(this.bulk())
                return amt
            },
            maxamt(){
                let amount = decimalZero
                return amount    
            },
            scstart(){
                let start = new Decimal(1e309)
                return start
            },
            effect(x) {
                return decimalZero
            },
        },*/