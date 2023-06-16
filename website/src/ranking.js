class RankingData {
    constructor(data) {
        this.data = data;
        this.sortedData = {
            "full" : {
                20000 : {},
                40000 : {},
                60000 : {},
                90000 : {}
            },
            "low" : {
                20000 : {},
                40000 : {},
                60000 : {},
                90000 : {}
            },
            "mid" : {
                20000 : {},
                40000 : {},
                60000 : {},
                90000 : {}
            },
            "high" : {
                20000 : {},
                40000 : {},
                60000 : {},
                90000 : {}
            }
        }
        this.sort_data();
        this.table = this.create_table("full",20000,10);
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

        for(var height in this.sortedData) {
            for(var length in this.sortedData[height]) {
                if(Object.keys(this.sortedData[height][length]).length === 0) {
                    continue;
                }
                var sortedData = this.get_data_by_score(height,length,false);
                this.sortedData[height][length] = {};
                this.sortedData[height][length] = sortedData;
                console.log(this.sortedData[height][length]);
            } 
        }
        console.log(this.sortedData);
    }

    get_data_by_score(height,length,reversed) {
        var keyArray = [];
        var returnObj = {};
        for(var key in this.sortedData[height][length]) {
            var score = parseInt(this.sortedData[height][length][key].score);
            var inserted = false;
            if(keyArray.length == 0) {
                keyArray[0] = key;
                inserted = true;
                continue;
            }
            for(var x = 0; x < keyArray.length; x++) {
                if(!reversed) {
                    if(score > parseInt(this.sortedData[height][length][keyArray[x]].score)) {
                        keyArray.unshift(key);
                        inserted = true;
                        break;
                    }
                    else{
                        if(x+1 != keyArray.length) {
                            if(score > parseInt(this.sortedData[height][length][keyArray[x+1]].score)){
                                keyArray.splice(x+1,0,key);
                                inserted = true;
                                break;
                            }
                        }
                    } 
                }
                else {
                    if(score < parseInt(this.sortedData[height][length][keyArray[x]].score)) {
                        keyArray.unshift(key);
                        inserted = true;
                        break;
                    }
                    else{
                        if(x+1 != keyArray.length) {
                            if(score < parseInt(this.sortedData[height][length][keyArray[x+1]].score)){
                                keyArray.splice(x+1,0,key);
                                inserted = true;
                                break;
                            }
                        }
                    } 
                }
            }
            if(!inserted) {
                keyArray.push(key);
            }
        }
        for(var x = 0; x < keyArray.length; x++) {
            returnObj[x] = this.sortedData[height][length][keyArray[x]];
        }
        console.log(returnObj);
        return returnObj;
    }

    create_table(height,length,maxAmount) {
        console.log(height,length);
        console.log(this.sortedData);
        var table = document.createElement("table");
        var thead = document.createElement("thead");
        var theadRow = thead.insertRow();
        var tbody = document.createElement("tbody");
        var nameTh = document.createElement("th");
        var scoreTh = document.createElement("th");

        table.className = "scoreTable";
        thead.className = "scoreThead";
        tbody.className = "scoreTbody";
        nameTh.className = "nameTh";
        scoreTh.className = "scoreTh";

        nameTh.innerHTML = "Username";
        scoreTh.innerHTML = "Score";

        table.appendChild(thead);
        theadRow.appendChild(nameTh);
        theadRow.appendChild(scoreTh);
        table.appendChild(tbody);

        for(var y = 0; y < maxAmount; y++) {
            var row = tbody.insertRow();
            var nameTd = document.createElement("td");
            var scoreTd = document.createElement("td");

            nameTd.className = "nameTd";
            scoreTd.className = "scoreTd";

            if(this.sortedData[height][length][y]) {
                nameTd.innerHTML = this.sortedData[height][length][y].username;
                scoreTd.innerHTML = this.sortedData[height][length][y].score;
            }
            
            row.appendChild(nameTd);
            row.appendChild(scoreTd);
        }

        return table;
    }


}