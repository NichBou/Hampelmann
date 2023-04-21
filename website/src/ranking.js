class RankingData {
    constructor(data) {
        this.data = data;
        this.sortedData = {
            "full" : {
                30000 : {},
                60000 : {}
            },
            "low" : {
                30000 : {},
                60000 : {}
            },
            "mid" : {
                30000 : {},
                60000 : {}
            },
            "high" : {
                30000 : {},
                60000 : {}
            }
        }
        this.sort_data();
        console.log(this);
    }

    sort_data() {
        for(var key in this.data) {
            for(var height in this.sortedData) {
                if(height == this.data[key].size) {
                    this.sortedData[height][this.data[key].length][Object.keys(this.sortedData[height][this.data[key].length]).length] = {
                        "username" : this.data[key].username,
                        "score" : this.data[key].score
                    }
                }
            }
        }
    }
}