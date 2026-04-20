class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title);
        this.engine.addChoice("Begin the story");
        document.body.style.backgroundColor = "#000000";
        const initBG = this.engine.storyData.InitialBackground;
        if (initBG){
            const img = new Image();
            img.src = `assets/${initBG}`;

            img.onload = () => {
                document.body.style.backgroundImage = `url(assets/${initBG})`;
                //document.body.style.backgroundSize = "cover";
                //document.body.style.backgroundPosition = "center";
                console.log("LOADED SUCCESSFULLY");
            };
            img.onerror = () => {
                console.warn(`Background image not found: assets/${initBG}`);
                console.log("ERRORED SUCCESSFULLY");
            };
    
        }
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation);
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key];

        const container = this.engine

        if (locationData.Background){
            console.log("MADE IT");
            const img = new Image();
            img.src = `assets/${locationData.Background}`;

            img.onload = () => {
                document.body.style.backgroundImage = `url(assets/${locationData.Background})`;
                //document.body.style.backgroundSize = "cover";
                //document.body.style.backgroundPosition = "center";
                console.log("LOADED SUCCESSFULLY");
            };

            img.onerror = () => {
                console.warn(`Background image not found: assets/${locationData.Background}`);
                console.log("ERRORED SUCCESSFULLY");
            };
        }

        this.engine.show(locationData.Body);

        if (key === "CabinLivingRoom"){
            this.handleLivingRoom();
        } if (key === "Exit"){
            //this.handleExit();
        } if (key.endsWith("Explore")){
            this.handleSearch(key);
        } else{
            this.displayChoices(locationData);
        }
    }

    displayChoices(locationData){
        if(locationData.Choices && locationData.Choices.length > 0) {
            for(let choice of locationData.Choices) {
                this.engine.addChoice(choice.Text, choice);
            }
        } else {
            this.engine.addChoice("The end.")
        }
    }

    handleSearch(keyName){
        let locationData = this.engine.storyData.Locations[keyName];

        const returnChoice = locationData.Choices.find(c => c.Text === "Return");

        if (keyName === "CBSExplore") this.engine.playerState.hasKey = true;
        if (keyName === "CKExplore") this.engine.playerState.hasCandle = true;
        if (keyName === "CLRExplore"){
            if (this.engine.playerState.hasKey){
                this.engine.playerState.trapDoor = true;
                this.engine.show("Looking back at the trap door, you use the key obtained from behind the cabin.\nIt unlocked!");
            } else {
                this.engine.show("Looking under, you find a trap door. The door is locked. There must be a way to enter.");
            }
        }
        if (keyName === "CBExplore"){
            if(this.engine.playerState.hasCandle == true){
                this.engine.playerState.hasSaw = true;
                this.engine.show("Using the candles you from the cabin kitchen, you investigate the basement further. By the walls behind the graveyard, you find a handsaw.");
            } else {
                this.engine.show("Its too dark to see anything.");
            }
        }
        if (keyName === "EExplore"){
            this.engine.show("Youve explored everything you can at this point. What do you do?");
            this.engine.addChoice("Escape", {Target: "Escape"});
        }

        //this.engine.show(locationData.Body);
        
        //if (returnChoice){
        //    this.engine.gotoScene(Location, returnChoice.Target);
        //}
        this.displayChoices(locationData);
    }

    handleLivingRoom(){
        if (this.engine.playerState.trapDoor == true){
            this.engine.addChoice("Basement", {Text: "You enter the secret room hidden under the couch.", Target: "CabinBasement"});
        }
    }

    handleBasement(){
        //this.engine.playerState.hasKey = true;
        //this.engine.show("You search the basement and find a rusted handsaw.");
        this.engine.addChoice("Return to Living Room", {Text: "Return to Living Room?", Target: "CabinLivingRoom"})
    }

    handleExit(){
        if (this.engine.playerState.hasKey){
            this.engine.show("Cool you have the key");
        } else {
            this.engine.show("Ew no key");
        }
    }

    handleChoice(choice) {
        if(choice) {
            this.engine.show("&gt; "+choice.Text);
            this.engine.gotoScene(Location, choice.Target);
        } else {
            this.engine.gotoScene(End);
        }
    }
}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');