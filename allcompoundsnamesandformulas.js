$(document).ready(function () {

//beginning of the things to replace
	var whatnameis = ""// prompt ("What is your name?");

// const pickBtn = document.getElementById('pickBtn');
const resultDiv = document.getElementById('result');

// pickBtn.addEventListener('click', () => {
  // // Grab only the checkboxes that are currently checked
  // const checkedBoxes = document.querySelectorAll('input[name="category"]:checked');
  // // Handle the case where nothing is checked
  // if (checkedBoxes.length === 0) {
    // resultDiv.textContent = 'Please check at least one category.';
    // resultDiv.style.color = '#d9534f';
    // return;
  // }

  // // Generate a random index based on the number of checked boxes
  // const randomIndex = Math.floor(Math.random() * checkedBoxes.length);
  // const selectedCategory = checkedBoxes[randomIndex].value;
// //alert (selectedCategory);
  // // Display the result
  // resultDiv.textContent = `Selected: ${selectedCategory}`;
  // resultDiv.style.color = '#333';
// });
var endSpace="";

	var askagain = function (whatnameis){
	whatnameis = prompt ("What is your full name (first and last)?");
	whatnameis=whatnameis.replace(/\s+/g, ' ');
	// console.error(whatnameis);
	// console.log(whatnameis.slice(0, 1));
	// alert("hello"+whatnameis);
	if (whatnameis.slice(0, 1)==' '){
	whatnameis=whatnameis.slice(1);
	}
	endSpace = whatnameis.slice(-1);
	if (whatnameis.length<2){
		askagain();
	}
	else if (!(/\s/.test(whatnameis))) {
    // It has any kind of whitespace
		askagain();
	}
	else if(endSpace==" ") {
        console.log("ends with space");
		askagain();
	}
	else{
	document.getElementById("nameis").innerHTML = whatnameis;
	}
    }
	askagain();
	whatnameis=document.getElementById("nameis").innerHTML;
	var loadDatabase = [];
var db;
var loginMessageShown = true;
	var auth = function () {
    // alert ("auth");
    firebase.auth().signInAnonymously()
    .then(function (result) {
        db = firebase.firestore();
        // db.settings({
            // timestampsInSnapshots: true
        // });

        // db.collection("chemscores").get().then(function (querySnapshot) {
            // querySnapshot.forEach(function (doc) {
                // // clone template row and append to table body
                // // var tr = tempTr.clone();
                // // tr.data('id', doc.id);
                // // console.warn(doc.id + "");
                // loadDatabase.push(doc.id + "");
                // // var data = doc.data();
                // // // set cell values from Contact data
                // // tr.find('td[data-prop]').each(function () {
                // // var td = $(this);
                // // td.text(data[td.data('prop')] || '');
                // // });
                // // tblBody.append(tr);
            // });
        // });
    })
    .catch(function (error) {
        alert("failed to anonymously sign-in");
    });

};
var init = function () {
    auth();

    // $('#testthisish').click();
};

auth();
function addLevelCompleted(nameis, dateis, levelcomplete) {
        // alert (levelcomplete);
        // let levelcompletenumber = 0;
        // if (levelcomplete === "levelOne") {
        // levelcompletenumber = 1;
        // } else if (levelcomplete === "levelTwo") {
        // levelcompletenumber = 2;
        // } else if (levelcomplete === "levelThree") {
        // levelcompletenumber = 3;
        // } else if (levelcomplete === "levelFour") {
        // levelcompletenumber = 4;
        // } else if (levelcomplete === "levelFive") {
        // levelcompletenumber = 5;
        // } else if (levelcomplete === "levelSix") {
        // levelcompletenumber = 6;
        // } else if (levelcomplete === "levelSeven") {
        // levelcompletenumber = 7;
        // } else if (levelcomplete === "levelEight") {
        // levelcompletenumber = 8;
        // } else if (levelcomplete === "levelNine") {
        // levelcompletenumber = 9;
        // } else if (levelcomplete === "levelTen") {
        // levelcompletenumber = 10;
        // }
        dateis=dateis.replace(/\s/g, '');
	dateis=firebase.firestore.Timestamp.fromDate(new Date(dateis)); 
        var data = { 
            date: dateis,
            name: whatnameis,
            score: levelcomplete,
			level: thisAppNum
        }
        db.collection("chemscores").add(data).then(function (result) {
            // list();
        })
        .catch(function (error) {
            console.warn("failed to save contact");
        });
    }

//end of the things to replace
		n =  new Date();
y = n.getFullYear();
m = n.getMonth() + 1;
d = n.getDate();
document.getElementById("date").innerHTML ="</sub>"+ m + " / " + d + " / " + y;		

	var times = 0;
	var numer1;
	var numer2;
	var denom1;
	var denom2;
	var number1;
	var number2;
	var number3;
	var number4;
	var xposit;
	var answer;
	var wrongAnswer1;
	var wrongAnswer2;
	var wrongAnswer3;
	var score = 0;
	var coeff1;
	var mag1;
	var coeff2;
	var mag2;
	var wrongCompound1;
	var wrongCompound2;
	var wrongCompound3;
	var thisAnswer = "";
	$(window).resize(function () {
		//$('.ansbox').css('width',window.innerWidth/4-2);
		//$('.ansbox').css('height',window.innerWidth/4-2);

		//$('#blocka').css('left',$('blocka').width*0);
		//$('#blockb').css('position','absolute');
		//$('#blockb').css('left',$('blockb').width*1);


		//$('#blockc').css('left',$('blocka').width*2);
		//$('#blockd').css('left',$('blocka').width*3);

		//$('.thequestion').css('font-size', window.innerWidth/100);
	});
	// var wrongAnswer4;
	// $('#bwordb').text(35);
	function specialMessage(score) {
		if (score < 0) {
			return " \n\ focus young skywalker";
		} else if (score < 5) {
			return "\n\ you are balanced, let's get buff";
		} else if (score < 10) {
			return "\n\ You have only reached a fraction of your potential";
		} else if (score < 15) {
			return "\n\ Show those denomihaters who's boss";
		} else if (score < 20) {
			return "\n\ you must be a numerator because you are on top of this";
		} else if (score < 25) {
			return "\n\ In all realness, your skill is like dividing by zero, it cannot be defined";
		} else {
			return "\n\ you are balanced, let's get buff";
		}

	}

	var getSigFigs = function (num) {
		if (!isFinite(Number(num))) {
			return -1;
		}
		var n = String(num).trim(),
		FIND_FRONT_ZEROS_SIGN_DOT_EXP = /^[\D0]+|\.|([e][^e]+)$/g,
		FIND_RIGHT_ZEROS = /0+$/g;

		if (!/\./.test(num)) {
			n = n.replace(FIND_RIGHT_ZEROS, "");
		}
		return n.replace(FIND_FRONT_ZEROS_SIGN_DOT_EXP, "").length;
	};

	function round(value, exp) {
		if (typeof exp === 'undefined' || +exp === 0)
			return Math.round(value);

		value = +value;
		exp = +exp;

		if (isNaN(value) || !(typeof exp === 'number' && exp % 1 === 0))
			return NaN;

		// Shift
		value = value.toString().split('e');
		value = Math.round( + (value[0] + 'e' + (value[1] ? (+value[1] + exp) : exp)));

		// Shift back
		value = value.toString().split('e');
		return  + (value[0] + 'e' + (value[1] ? (+value[1] - exp) : -exp));
	}

	function sigFigs(n, sig) {
		n = Math.abs(n);
		var mult = Math.pow(10,
				sig - Math.floor(Math.log(n) / Math.LN10) - 1);
		return Math.round(n * mult) / mult;
	}

	var toOurExponential = function (n1) { //returns a string including the *10^ exoitebct


		var answerString = n1.toExponential() + "";
		//	answerString=round(answerString,3)+"";
		var eSpot = answerString.indexOf("e");
		var exponency = answerString.substring(eSpot + 1, answerString.length);
		if (exponency.substring(0, 1) === "+") {
			exponency = exponency.substring(1, exponency.length);
		}

		var nakedAnswer = answerString.substring(0, eSpot);
		var answerStringFinal = answerString.substring(0, eSpot) + "*10^" + exponency;
		return answerStringFinal;
	};

	var setupAnswers = function (balancedFormulaArray, cationArray, anionArray) { // the array coming in has [balancedFormula, catNum, anNum];

		// var moles = n1*Math.pow(10, m1)/mW;
		// var molar = moles/(n2*Math.pow(10,m2));
		// var answerString=Number(sigFigs(Number(molar),3))+"";

		var molarMass = cationArray[1] * balancedFormulaArray[1] + anionArray[1] * balancedFormulaArray[2];
		var w1molarMass = cationArray[1] * balancedFormulaArray[2] + anionArray[1] * balancedFormulaArray[2] + 1;
		var w2molarMass = cationArray[1] * balancedFormulaArray[1] + anionArray[1] * balancedFormulaArray[1] + 2;
		var w3molarMass = cationArray[1] * balancedFormulaArray[2] + anionArray[1] * balancedFormulaArray[1] + 3;

		// balancedFormulaArray
		//	$('#num1').text("What is the molar mass of " + balancedFormulaArray[0]+"?");

		// $('body :not(script)').contents().filter(function() {
		// return this.nodeType === 3;
		// }).replaceWith(function() {
		// return this.nodeValue.replace(/[0123456789.]/g, '<sub>$&</sub>');
		// });

		answer = balancedFormulaArray[0] + ""; //Number(sigFigs(Number(molarMass),5))+" g/mol ";
		wrongAnswer1 = wrongCompound1[0] + ""; //Number(sigFigs(Number(w3molarMass),5))+" g/mol ";
		wrongAnswer2 = wrongCompound2[0] + ""; //Number(sigFigs(Number(w1molarMass),5))+" g/mol ";
		wrongAnswer3 = wrongCompound3[0] + ""; //Number(sigFigs(Number(w2molarMass),5))+" g/mol ";
		//$('#scoremessage').text(n1 +" " + n2 + " " +Number(n1)/Number(n2));
		// var answerString=Number(sigFigs(Number(n1/n2),3)).toExponential()+"";

		// var eSpot=answerString.indexOf("e");
		// var exponency=answerString.substring(eSpot+1, answerString.length);


		// if (exponency.substring(0,1)==="+"){
		// exponency=exponency.substring(1,exponency.length);
		// }
		// var nakedAnswer=answerString.substring(0,eSpot);
		// var answerStringFinal=answerString.substring(0,eSpot)+"*10^"+exponency;


		// answer=toOurExponential(sigFigs((n1/n2),3))+" "+thisunits;
		// wrongAnswer1=nakedAnswer+"*10^"+(Math.floor(Math.random()*20)-10)+" "+thisunits;
		// wrongAnswer2=nakedAnswer+"*10^"+(Math.floor(Math.random()*20)-10)+" "+thisunits;
		// wrongAnswer3=nakedAnswer+"*10^"+(Math.floor(Math.random()*20)-10)+" "+thisunits;


		// var eSpot=answerString.indexOf("e");
		// var exponency=answerString.substring(eSpot+1, answerString.length);

		// if (exponency.substring(0,1)==="+"){
		// exponency=exponency.substring(1,exponency.length);
		// }
		// var nakedAnswer=answerString.substring(0,eSpot);
		// var answerStringFinal=answerString.substring(0,eSpot)+"*10^"+exponency;


		// answer="a";
		// wrongAnswer1="b";
		// wrongAnswer2="c";
		// wrongAnswer3="d";

		// var moles = n1*Math.pow(10, m1)/mW;
		// var molar = moles/(n2*Math.pow(10,m2));
		// var answerString=Number(sigFigs(Number(molar),3))+"";
		// answer=answerString+" M ";
		// wrongAnswer1=Number(sigFigs(Number(moles),3))+" M ";
		// wrongAnswer2=Number(sigFigs(Number(1/moles),3))+" M ";
		// wrongAnswer3=Number(sigFigs(Number(1/molar),3))+" M ";


		// var moles = n1*Math.pow(10, m1)/mW;
		// var molar = moles/(n2*Math.pow(10,m2));
		// var answerString=Number(sigFigs(Number(molar),3))+"";
		// answer=answerString+" M " + fN + " solution";
		// wrongAnswer1=Number(sigFigs(Number(moles),3))+" M " + fN + " solution";
		// wrongAnswer2=Number(sigFigs(Number(1/moles),3))+" M " + fN +" solution";
		// wrongAnswer3=Number(sigFigs(Number(1/molar),3))+" M " + fN + " solution";

		var answers = [];
		answers[0] = answer;
		answers[1] = wrongAnswer1;
		answers[2] = wrongAnswer2;
		answers[3] = wrongAnswer3;

		for (i = 0; i < answers.length; i++) {

			for (j = 0; j < answers.length; j++) {
				if ((j != i) && (answers[i] === answers[j])) {
					alert('error');
					resetQuestion();
				}
			}
		}

		$("*").removeClass('answer');
		$("*").removeClass('wrongAnswer');
		$("*").removeClass('wrong');
		$("#boxa").addClass('wrongAnswer');
		$("#boxb").addClass('wrongAnswer');
		$("#boxc").addClass('wrongAnswer');
		$("#boxd").addClass('wrongAnswer');

		var random3 = Math.floor(Math.random() * 24);
		if (random3 === 0) {
			document.getElementById("bworda").innerHTML = answer;
			document.getElementById("bwordb").innerHTML = wrongAnswer1;
			document.getElementById("bwordc").innerHTML = wrongAnswer2;
			document.getElementById("bwordd").innerHTML = (wrongAnswer3);
			$('#boxa').addClass('answer');
		} else if (random3 === 1) {
			document.getElementById("bworda").innerHTML = (answer);
			document.getElementById("bwordc").innerHTML = (wrongAnswer1);
			document.getElementById("bwordb").innerHTML = (wrongAnswer2);
			document.getElementById("bwordd").innerHTML = (wrongAnswer3);
			$('#boxa').addClass('answer');
		} else if (random3 === 2) {
			document.getElementById("bworda").innerHTML = (answer);
			document.getElementById("bwordc").innerHTML = (wrongAnswer1);
			document.getElementById("bwordd").innerHTML = (wrongAnswer2);
			document.getElementById("bwordb").innerHTML = (wrongAnswer3);
			$('#boxa').addClass('answer');
		} else if (random3 === 3) {
			document.getElementById("bworda").innerHTML = (answer);
			document.getElementById("bwordd").innerHTML = (wrongAnswer1);
			document.getElementById("bwordb").innerHTML = (wrongAnswer2);
			document.getElementById("bwordc").innerHTML = (wrongAnswer3);
			$('#boxa').addClass('answer');
		} else if (random3 === 4) {
			document.getElementById("bworda").innerHTML = (answer);
			document.getElementById("bwordb").innerHTML = (wrongAnswer1);
			document.getElementById("bwordd").innerHTML = (wrongAnswer2);
			document.getElementById("bwordc").innerHTML = (wrongAnswer3);
			$('#boxa').addClass('answer');
		} else if (random3 === 5) {
			document.getElementById("bworda").innerHTML = (answer);
			document.getElementById("bwordd").innerHTML = (wrongAnswer1);
			document.getElementById("bwordc").innerHTML = (wrongAnswer2);
			document.getElementById("bwordb").innerHTML = (wrongAnswer3);
			$('#boxa').addClass('answer');
		} else if (random3 === 6) {
			document.getElementById("bwordb").innerHTML = (answer);
			document.getElementById("bworda").innerHTML = (wrongAnswer1);
			document.getElementById("bwordc").innerHTML = (wrongAnswer2);
			document.getElementById("bwordd").innerHTML = (wrongAnswer3);
			$('#boxb').addClass('answer');
		} else if (random3 === 7) {
			document.getElementById("bwordb").innerHTML = (answer);
			document.getElementById("bworda").innerHTML = (wrongAnswer1);
			document.getElementById("bwordd").innerHTML = (wrongAnswer2);
			document.getElementById("bwordc").innerHTML = (wrongAnswer3);
			$('#boxb').addClass('answer');
		} else if (random3 === 8) {
			document.getElementById("bwordb").innerHTML = (answer);
			document.getElementById("bwordc").innerHTML = (wrongAnswer1);
			document.getElementById("bwordd").innerHTML = (wrongAnswer2);
			document.getElementById("bworda").innerHTML = (wrongAnswer3);
			$('#boxb').addClass('answer');
		} else if (random3 === 9) {
			document.getElementById("bwordb").innerHTML = (answer);
			document.getElementById("bwordc").innerHTML = (wrongAnswer1);
			document.getElementById("bworda").innerHTML = (wrongAnswer2);
			document.getElementById("bwordd").innerHTML = (wrongAnswer3);
			$('#boxb').addClass('answer');
		} else if (random3 === 10) {
			document.getElementById("bwordb").innerHTML = (answer);
			document.getElementById("bwordd").innerHTML = (wrongAnswer1);
			document.getElementById("bworda").innerHTML = (wrongAnswer2);
			document.getElementById("bwordc").innerHTML = (wrongAnswer3);
			$('#boxb').addClass('answer');
		} else if (random3 === 11) {
			document.getElementById("bwordb").innerHTML = (answer);
			document.getElementById("bwordd").innerHTML = (wrongAnswer1);
			document.getElementById("bwordc").innerHTML = (wrongAnswer2);
			document.getElementById("bworda").innerHTML = (wrongAnswer3);
			$('#boxb').addClass('answer');
		} else if (random3 === 12) {
			document.getElementById("bwordc").innerHTML = (answer);
			document.getElementById("bworda").innerHTML = (wrongAnswer1);
			document.getElementById("bwordb").innerHTML = (wrongAnswer2);
			document.getElementById("bwordd").innerHTML = (wrongAnswer3);
			$('#boxc').addClass('answer');
		} else if (random3 === 13) {
			document.getElementById("bwordc").innerHTML = (answer);
			document.getElementById("bworda").innerHTML = (wrongAnswer1);
			document.getElementById("bwordd").innerHTML = (wrongAnswer2);
			document.getElementById("bwordb").innerHTML = (wrongAnswer3);
			$('#boxc').addClass('answer');
		} else if (random3 === 14) {
			document.getElementById("bwordc").innerHTML = (answer);
			document.getElementById("bwordb").innerHTML = (wrongAnswer1);
			document.getElementById("bwordd").innerHTML = (wrongAnswer2);
			document.getElementById("bworda").innerHTML = (wrongAnswer3);
			$('#boxc').addClass('answer');
		} else if (random3 === 15) {
			document.getElementById("bwordc").innerHTML = (answer);
			document.getElementById("bwordb").innerHTML = (wrongAnswer1);
			document.getElementById("bworda").innerHTML = (wrongAnswer2);
			document.getElementById("bwordd").innerHTML = (wrongAnswer3);
			$('#boxc').addClass('answer');
		} else if (random3 === 16) {
			document.getElementById("bwordc").innerHTML = (answer);
			document.getElementById("bwordd").innerHTML = (wrongAnswer1);
			document.getElementById("bworda").innerHTML = (wrongAnswer2);
			document.getElementById("bwordb").innerHTML = (wrongAnswer3);
			$('#boxc').addClass('answer');
		} else if (random3 === 17) {
			document.getElementById("bwordc").innerHTML = (answer);
			document.getElementById("bwordd").innerHTML = (wrongAnswer1);
			document.getElementById("bwordb").innerHTML = (wrongAnswer2);
			document.getElementById("bworda").innerHTML = (wrongAnswer3);
			$('#boxc').addClass('answer');
		} else if (random3 === 18) {
			document.getElementById("bwordd").innerHTML = (answer);
			document.getElementById("bworda").innerHTML = (wrongAnswer1);
			document.getElementById("bwordb").innerHTML = (wrongAnswer2);
			document.getElementById("bwordc").innerHTML = (wrongAnswer3);
			$('#boxd').addClass('answer');
		} else if (random3 === 19) {
			document.getElementById("bwordd").innerHTML = (answer);
			document.getElementById("bworda").innerHTML = (wrongAnswer1);
			document.getElementById("bwordc").innerHTML = (wrongAnswer2);
			document.getElementById("bwordb").innerHTML = (wrongAnswer3);
			$('#boxd').addClass('answer');
		} else if (random3 === 20) {
			document.getElementById("bwordd").innerHTML = (answer);
			document.getElementById("bwordb").innerHTML = (wrongAnswer1);
			document.getElementById("bworda").innerHTML = (wrongAnswer2);
			document.getElementById("bwordc").innerHTML = (wrongAnswer3);
			$('#boxd').addClass('answer');
		} else if (random3 === 21) {
			document.getElementById("bwordd").innerHTML = (answer);
			document.getElementById("bwordb").innerHTML = (wrongAnswer1);
			document.getElementById("bwordc").innerHTML = (wrongAnswer2);
			document.getElementById("bworda").innerHTML = (wrongAnswer3);
			$('#boxd').addClass('answer');
		} else if (random3 === 22) {
			document.getElementById("bwordd").innerHTML = (answer);
			document.getElementById("bwordc").innerHTML = (wrongAnswer1);
			document.getElementById("bworda").innerHTML = (wrongAnswer2);
			document.getElementById("bwordb").innerHTML = (wrongAnswer3);
			$('#boxd').addClass('answer');
		} else if (random3 === 23) {
			document.getElementById("bwordd").innerHTML = (answer);
			document.getElementById("bwordc").innerHTML = (wrongAnswer1);
			document.getElementById("bwordb").innerHTML = (wrongAnswer2);
			document.getElementById("bworda").innerHTML = (wrongAnswer3);
			$('#boxd').addClass('answer');
		}
		$('body :not(script)').contents().filter(function () {
			return this.nodeType === 3;
		}).replaceWith(function () {
			return this.nodeValue.replace(/[0123456789.]/g, '<sub>$&</sub>');
		});
		//check above
	};
	// $('#num2').text($('#num1').val());


	var getMagnitude = function (othermag) {
		var thismag = othermag;
		while (thismag == othermag) {
			var rannum = (Math.floor(Math.random() * 8));

			if (rannum == 0) {
				thismag = -9;
			} else if (rannum == 1) {
				thismag = -6;
			} else if (rannum == 2) {
				thismag = -3;
			} else if (rannum == 3) {
				thismag = -2;
			} else if (rannum == 4) {
				thismag = -1;
			} else if (rannum == 5) {
				thismag = 0;
			} else if (rannum == 6) {
				thismag = 3;
			}
			// else if (rannum==7){
			// 	thismag=6;
			// }
		}
		return thismag;

	};

	var getUnit = function (rannum) {
		var thismag = "";
		if (rannum == 0) {}
		else if (rannum == -6) {
			thismag = "\u03BC";
		} else if (rannum == -3) {
			thismag = "m";
		} else if (rannum == -2) {
			thismag = "c";
		} else if (rannum == -1) {
			thismag = "d";
		} else if (rannum == 3) {
			thismag = "k";
		}
		// else if (rannum==6){
		// 	thismag="M";
		// }
		else if (rannum == -9) {
			thismag = "n";
		}
		return thismag;
	};

	var getRandomMolecule = function () {
		var moleculeName = "";
		randomunitnum = (Math.floor(Math.random() * 6));
		if (randomunitnum == 0) {
			moleculeName = "CaCl2";
		} else if (randomunitnum == 1) {
			moleculeName = "NaCl";
		} else if (randomunitnum == 2) {
			moleculeName = "C6H12O6";
		} else if (randomunitnum == 3) {
			moleculeName = "(NH4)3N";
		} else if (randomunitnum == 4) {
			moleculeName = "H2SO4";
		} else if (randomunitnum == 5) {
			moleculeName = "KBr";
		}
		return moleculeName;

	};
	var getMolarMassText = function (unitName) {
		var mW = "";
		if (unitName == "CaCl2") {
			mW = 110.98;
		} else if (unitName == "NaCl") {
			mW = 58.44;
		} else if (unitName == "C6H12O6") {
			mW = 180.16;
		} else if (unitName == "(NH4)3N") {
			mW = 68.16;
		} else if (unitName == "H2SO4") {
			mW = 98.08;
		} else if (unitName == "KBr") {
			mW = 119.00;
		}
		return mW;
	};

	var getRandomUnit = function () {
		var unitName = "";
		randomunitnum = (Math.floor(Math.random() * 6));
		if (randomunitnum == 0) {
			unitName = "L";
		} else if (randomunitnum == 1) {
			unitName = "g";
		} else if (randomunitnum == 2) {
			unitName = "M";
		} else if (randomunitnum == 3) {
			unitName = "m";
		} else if (randomunitnum == 4) {
			unitName = "mol";
		} else if (randomunitnum == 5) {
			unitName = "atm";
		}
		return unitName;

	};

	var getCorrectChemicalFormula = function (moleculeName) {
		var newName = "";
		//randomunitnum=(Math.floor(Math.random()*6));
		if (moleculeName == "CaCl2") {
			newName = "CaCl" + ("2");
		} else if (moleculeName == "NaCl") {
			newName = "CaCl" + ("2");
		} else if (moleculeName == "C6H12O6") {
			newName = "C" + ("6") + "H" + ("12") + "O" + ("6");
		} else if (moleculeName == "(NH4)3N") {
			newName = "(NH" + ("4") + ")" + ("3") + "N";
		} else if (moleculeName == "H2SO4") {
			newName = "H" + ("2") + "SO" + ("4");
		} else if (moleculeName == "KBr") {
			newName = "KBr";
		}
		return newName;

		//randomunitnum=(Math.floor(Math.random()*6));
		// if (moleculeName=="CaCl2"){
		// newName="CaCl"+("2");
		// }
		// else if (moleculeName=="NaCl"){
		// newName="CaCl"+("2");
		// }
		// else if (moleculeName=="C6H12O6"){
		// newName="C"+("6")+"H"+("12")+"O"+("6");
		// }
		// else if (moleculeName=="(NH4)3N"){
		// newName="(NH"+("4")+")"+("3")+"N";
		// }
		// else if (moleculeName=="H2SO4"){
		// newName="H"+("2")+"SO"+("4");
		// }
		// else if (moleculeName=="KBr"){
		// newName="KBr";
		// }
		// return newName;
	};

	var getRandomCation = function (charge) {
		var cation = ["", 0, false, ""]; //where "" is cation and "" is molar mass;

		if (charge == 1) {
			randomunitnum = (Math.floor(Math.random() * 6));
			if (randomunitnum == 0) {
				cation = ["Na", 22.99, false, "Sodium"];
			} else if (randomunitnum == 1) {
				cation = ["K", 39.10, false, "Potassium"];
			} else if (randomunitnum == 2) {
				cation = ["Li", 6.94, false, "Lithium"];
			} else if (randomunitnum == 3) {
				cation = ["Cu", 63.546, false, "Copper (I)"];
			} else if (randomunitnum == 4) {
				cation = ["NH<sub>4</sub>", 18.05, true, "Ammonium"];
			} else if (randomunitnum == 5) {
				cation = ["Ag", 63.546, false, "Silver"];
			} else if (randomunitnum == 5) {
				cation = ["Au", 63.546, false, "Gold (I)"];
			}
		} else if (charge == 2) {
			randomunitnum = (Math.floor(Math.random() * 11));
			if (randomunitnum == 0) {
				cation = ["Ca", 40.08, false, "Calcium"];
			} else if (randomunitnum == 1) {
				cation = ["Ba", 137.33, false, "Barium"];
			} else if (randomunitnum == 2) {
				cation = ["Mg", 24.31, false, "Magnesium"];
			} else if (randomunitnum == 3) {
				cation = ["Fe", 55.85, false, "Iron (II)"];
			} else if (randomunitnum == 4) {
				cation = ["Be", 9.01, false, "Beryllium"];
			} else if (randomunitnum == 5) {
				cation = ["Pb", 9.01, false, "Lead (II)"];
			} else if (randomunitnum == 6) {
				cation = ["Sn", 9.01, false, "Tin (II)"];
			} else if (randomunitnum == 7) {
				cation = ["Zn", 9.01, false, "Zinc"];
			} else if (randomunitnum == 8) {
				cation = ["Co", 9.01, false, "Cobalt (II)"];
			} else if (randomunitnum == 9) {
				cation = ["Cu", 9.01, false, "Copper (II)"];
			}else if (randomunitnum == 10) {
				cation = ["Au", 55.85, false, "Gold (II)"];
			}
		} else if (charge == 3) {
			randomunitnum = (Math.floor(Math.random() * 3));
			if (randomunitnum == 0) {
				cation = ["Al", 26.98, false, "Aluminum"];
			} else if (randomunitnum == 1) {
				cation = ["B", 10.81, false, "Boron"];
			} else if (randomunitnum == 2) {
				cation = ["Fe", 55.85, false, "Iron (III)"];
			} 
		} else if (charge == 4) {
			randomunitnum = (Math.floor(Math.random() * 2));
			if (randomunitnum == 0) {
				cation = ["Pb", 26.98, false, "Lead (IV)"];
			} else if (randomunitnum == 1) {
				cation = ["Sn", 10.81, false, "Tin (IV)"];
			}
		}
		return cation;
	};
	var getRandomAnion = function (charge) {
		var anion = ["", 0, false]; //where "" is anion and "" is molar mass;

		if (charge == 1) {
			randomunitnum = (Math.floor(Math.random() * 12));
			if (randomunitnum == 0) {
				anion = ["F", 22.99, false, "Fluoride", "hydrofluoric acid"];
			} else if (randomunitnum == 1) {
				anion = ["Cl", 39.10, false, "Chloride", "hydrochloric acid"];
			} else if (randomunitnum == 2) {
				anion = ["NO<sub>3</sub>", 6.94, true, "Nitrate", "nitric acid"];
			} else if (randomunitnum == 3) {
				anion = ["NO<sub>2</sub>", 1.01, true, "Nitrite", "nitrous acid"];
			} else if (randomunitnum == 4) {
				anion = ["Br", 18.05, false, "Bromide", "hydrobromic acid"];
			} else if (randomunitnum == 5) {
				anion = ["CN", 18.05, true, "Cyanide", "hydrocyanic acid"];
			} else if (randomunitnum == 6) {
				anion = ["ClO", 18.05, true, "Hypochlorite", "hypochlorous acid"];
			} else if (randomunitnum == 7) {
				anion = ["OH", 18.05, true, "Hydroxide", "pick another"];
			} else if (randomunitnum == 8) {
				anion = ["ClO<sub>4</sub>", 18.05, true, "Perchlorate", "perchloric acid"];
			} else if (randomunitnum == 9) {
				anion = ["MnO<sub>4</sub>", 18.05, true, "Permanganate", "permanganic acid"];
			} else if (randomunitnum == 10) {
				anion = ["ClO<sub>2</sub>", 18.05, true, "Chlorite", "chlorous acid"];
			} else if (randomunitnum == 11) {
				anion = ["ClO<sub>3</sub>", 18.05, true, "Chlorate", "chloric acid"];
			}
		} else if (charge == 2) {
			randomunitnum = (Math.floor(Math.random() * 8));
			if (randomunitnum == 0) {
				anion = ["O", 16.00, false, "Oxide", "pick another"];
			} else if (randomunitnum == 1) {
				anion = ["S", 32.06, false, "Sulfide", "hydrosulfuric acid"];
			} else if (randomunitnum == 2) {
				anion = ["SO<sub>4</sub>", 96.06, true, "Sulfate", "sulfuric acid"];
			} else if (randomunitnum == 3) {
				anion = ["SO<sub>3</sub>", 80.06, true, "Sulfite", "sulfurous acid"];
			} else if (randomunitnum == 4) {
				anion = ["CO<sub>3</sub>", 60.01, true, "Carbonate", "carbonic acid"];
			} else if (randomunitnum == 5) {
				anion = ["CrO<sub>4</sub>", 116.00, true, "Chromate", "chromic acid"];
			} else if (randomunitnum == 6) {
				anion = ["Cr<sub>2</sub>O<sub>7</sub>", 116.00, true, "Dichromate", "dichromic acid"];
			} else if (randomunitnum == 7) {
				anion = ["CO<sub>3</sub>", 116.00, true, "Carbonate", "carbonic acid"];
			
			} 
		} else if (charge == 3) {
			randomunitnum = (Math.floor(Math.random() * 4));
			if (randomunitnum == 0) {
				anion = ["N", 14.01, false, "Nitride", "pick another"];
			} else if (randomunitnum == 1) {
				anion = ["P", 30.97, false, "Phosphide", "pick another"];
			} else if (randomunitnum == 2) {
				anion = ["PO<sub>4</sub>", 94.97, true, "Phosphate", "phosphoric acid"];
			} else if (randomunitnum == 3) {
				anion = ["PO<sub>3</sub>", 78.97, true, "Phosphite", "phosphorous acid"];
			}
		}
		return anion;
	};

	var getBalancedIonicCompound = function (cation, cationCharge, anion, anionCharge) {
		var balancedFormula = "";
		var catNum = 1;
		var anNum = 1;
		var catSub = "";
		var anSub = "";
		if (cationCharge == anionCharge) {
			balancedFormula = "" + cation[0] + anion[0];

		} 
	
		
		else {
			if (cationCharge > 1) {
				if ((checkPolyatomicIon(anion)) && (!anion[0].includes("("))) {
					anion[0] = "(" + anion[0] + ")";
				}
				anSub = cationCharge;
			}
			if (anionCharge > 1) {
				if ((checkPolyatomicIon(cation)) && (!cation[0].includes("("))) {
					cation[0] = "(" + cation[0] + ")";
				}
				catSub = anionCharge;
			}
			
			catNum = anionCharge;
			anNum = cationCharge;
			if ((cationCharge == 4)&&(anionCharge==2)){
				catSub = "";
				anSub = "2";
			}
			balancedFormula = "" + cation[0] + "<sub>"+catSub+"</sub>" + anion[0]+ "<sub>" + anSub+"</sub>";
		}
		var balancedArray = [balancedFormula, catNum, anNum];
		return balancedArray;
		//return balancedFormula;
	};

	var checkPolyatomicIon = function (ion) {
		var polyCheck = false;
		polyCheck = ion[2];

		return polyCheck;
	};
var getCovalentSymbol=function(elementName){
		let eSymbol="";
		if (elementName=="Carbon"){
		eSymbol="C"
		}
		if (elementName=="Oxygen"){
		eSymbol="O"
		}
		if (elementName=="Nitrogen"){
		eSymbol="N"
		}
		if (elementName=="Hydrogen"){
		eSymbol="H"
		}
		if (elementName=="Chlorine"){
		eSymbol="Cl"
		}
		if (elementName=="Fluorine"){
		eSymbol="F"
		}
		if (elementName=="Iodine"){
		eSymbol="I"
		}
		if (elementName=="Hydrogen"){
		eSymbol="H"
		}
		if (elementName=="Sulfur"){
		eSymbol="S"
		}
		
		if (elementName=="Boron"){
		eSymbol="B"
		}
		
		if (elementName=="Bromine"){
		eSymbol="Br"
		}
		
		if (elementName=="Phosphorus"){
		eSymbol="P"
		}
		
		if (elementName=="Silicon"){
		eSymbol="Si"
		}
		return eSymbol;
	}
	
	var getCovalentName = function(prefixOne, valueOne, prefixTwo, valueTwo){
		if (valueTwo=="Nitrogen"){
			valueTwo="nitride";
		}
		else if (valueTwo=="Carbon"){
			valueTwo="carbide";
		}		
		else if (valueTwo=="Oxygen"){
			valueTwo="oxide";
		}	
		else if (valueTwo=="Chlorine"){
			valueTwo="chloride";
		}	
		else if (valueTwo=="Phosphorus"){
			valueTwo="phosphide";
		}	
		else if (valueTwo=="Bromine"){
			valueTwo="bromide";
		}	
		else if (valueTwo=="Iodine"){
			valueTwo="iodide";
		}	
		else if (valueTwo=="Sulfur"){
			valueTwo="sulfide";
		}	
		else if (valueTwo=="Fluorine"){
			valueTwo="fluoride";
		}
		
		
	if (prefixOne==1){
	valueOne=valueOne;
	}
	if (prefixTwo==1){
	if (valueTwo=="oxide"){
	valueTwo="monoxide";
	}
	else{
	valueTwo="mono"+valueTwo;
	}
	}
	if (prefixOne==2){
	valueOne="di"+valueOne;
	}
	if (prefixTwo==2){
	valueTwo="di"+valueTwo;
	}
	if (prefixOne==3){
	valueOne="tri"+valueOne;
	}
	if (prefixTwo==3){
	valueTwo="tri"+valueTwo;
	}
	if (prefixOne==4){
	valueOne="tetra"+valueOne;
	}
	if (prefixTwo==4){
	valueTwo="tetra"+valueTwo;
	}
	if (prefixOne==5){
	valueOne="penta"+valueOne;
	}
	if (prefixTwo==5){
	valueTwo="penta"+valueTwo;
	}
	if (prefixOne==6){
	valueOne="hexa"+valueOne;
	}
	if (prefixTwo==6){
	valueTwo="hexa"+valueTwo;
	}
	if (prefixOne==7){
	valueOne="hepta"+valueOne;
	}
	if (prefixTwo==7){
	valueTwo="hepta"+valueTwo;
	}
	if (prefixOne==8){
	valueOne="octa"+valueOne;
	}
	if (prefixTwo==8){
	valueTwo="octa"+valueTwo;
	}
	if (prefixOne==9){
	valueOne="nona"+valueOne;
	}
	if (prefixTwo==9){
	valueTwo="nona"+valueTwo;
	}
	if (prefixOne==10){
	valueOne="deca"+valueOne;
	}
	if (prefixTwo==10){
	valueTwo="deca"+valueTwo;
	}
	
	return valueOne+" "+valueTwo;
	}
	
	var getAlkane =function(carbonx) {
	
};

var getOrganicPrefix = function(carbonx){
	var prefix = "blank";
	switch (carbonx) {
	case 1:
		prefix = "meth";
		break;
	case 2:
		prefix = "eth";
		break;
	case 3:
		prefix = "prop";
		break;
	case 4:
		prefix = "but";
		break;
	case 5:
		prefix = "pent";
		break;
	case 6:
		prefix = "hex";
		break;
	case 7:
		prefix = "hept";
		break;
	case 8:
		prefix = "oct";
		break;
	case 9:
		prefix = "non";
		break;
	case 10:
		prefix = "dec";
		break;
	}
	return prefix;
};

var getOrganicSuffix = function (quality) {
	var suffix = "blank";
	switch (quality) {
	case 1:
		suffix = "ane";
		break;
	case 2:
		suffix = "ene";
		break;
	case 3:
		suffix = "yne";
		break;
	case 4:
		suffix = "anol";
		break;
	}
	return suffix;
};

var getOrganicFormula = function (carbonx, quality){
var organicFormula = "blank";
var carbony=carbonx;
if (carbony==1){
	carbony="";
}
	switch (quality) {
	case 1:
		//alert ("2");
		organicFormula = "C" + (""+carbony).sub()+"H"+(""+(carbonx*2+2)).sub();
		break;
	case 2:
		//alert ("3");
		organicFormula = "C" + (""+carbony).sub()+"H"+(""+(carbonx*2)).sub();
		break;
	case 3:
		//alert ("4");
		organicFormula = "C" + (""+carbony).sub()+"H"+(""+(carbonx*2-2)).sub();
		break;
	case 4:
		//alert ("1");
		organicFormula = "C" + (""+carbony).sub()+"H"+(""+(carbonx*2+1)).sub()+"OH";
		
		break;
	}
	//alert (organicFormula);
	return organicFormula;
};
var generateCovalentCompoundStuff = function (randV1, randV2){
		let localValueOne="";
		let localValueTwo="";
		if (randV1==1){
			 localValueOne="Carbon"
		}
		if (randV2==1){
			 localValueTwo="Carbon"
		}	
		if (randV1==2){
			 localValueOne="Sulfur"
		}
		if (randV2==2){
			 localValueTwo="Sulfur"
		}	
		if (randV1==3){
			 localValueOne="Chlorine"
		}
		if (randV2==3){
			 localValueTwo="Chlorine"
		}	
		if (randV1==4){
			 localValueOne="Nitrogen"
		}
		if (randV2==4){
			 localValueTwo="Nitrogen"
		}	
		if (randV1==5){
			 localValueOne="Phosphorus"
		}
		if (randV2==5){
			 localValueTwo="Phosphorus"
		}	
		if (randV1==6){
			 localValueOne="Iodine"
		}
		if (randV2==6){
			 localValueTwo="Iodine"
		}	
		if (randV1==7){
			 localValueOne="Fluorine"
		}
		if (randV2==7){
			 localValueTwo="Fluorine"
		}	
		if (randV1==8){
			 localValueOne="Bromine"
		}
		if (randV2==8){
			 localValueTwo="Bromine"
		}	
		// if (randV1==9){
			 // localValueOne="Carbon"
		// }
		// if (randV2==9){
			 // localValueTwo="Carbon"
		// }	
		// if (randV1==10){
			 // localValueOne="Carbon"
		// }
		// if (randV2==10){
			 // localValueTwo="Carbon"
		// }	
		// if (randV1==11){
			 // localValueOne="Carbon"
		// }
		// if (randV2==11){
			 // localValueTwo="Carbon"
		// }		
let covArray=[localValueOne, localValueTwo];		
		return covArray;
	}
	var resetQuestion = function () {
		
		
				n =  new Date();
y = n.getFullYear();
m = n.getMonth() + 1;
d = n.getDate();
document.getElementById("date").innerHTML ="</sub>"+ m + " / " + d + " / " + y;

// Grab only the checkboxes that are currently checked
  const checkedBoxes = document.querySelectorAll('input[name="category"]:checked');
  const checkedDirections = document.querySelectorAll('input[name="direction"]:checked');

  // Handle the case where nothing is checked
if (checkedBoxes.length === 0) {
    resultDiv.textContent = 'Please check at least one category.';
    resultDiv.style.color = '#d9534f';
    return;
  }
if (checkedDirections.length === 0) {
    resultDiv.textContent = 'Please check at least one direction.';
    resultDiv.style.color = '#d9534f';
    return;
  }
  // Generate a random index based on the number of checked boxes
  const randomIndex = Math.floor(Math.random() * checkedBoxes.length);
  const randomIndexDirection = Math.floor(Math.random() * checkedDirections.length);
  const selectedCategory = checkedBoxes[randomIndex].value;
  const selectedDirection = checkedDirections[randomIndexDirection].value;
  console.log(checkedDirections+" "+randomIndexDirection+" "+selectedDirection);
if (selectedCategory=="Ionic"){
		// the below code is for ion picking
		var randomunitnum3 = (Math.floor(Math.random() * 4) + 1);
		var cationCharge = randomunitnum3;
		//alert (cationCharge);
		var cationArray = getRandomCation(cationCharge);
		var randomunitnum2 = (Math.floor(Math.random() * 3) + 1);
		var anionCharge = randomunitnum2;
		var anionArray = getRandomAnion(anionCharge);

		var balancedFormulaArray = getBalancedIonicCompound(cationArray, cationCharge, anionArray, anionCharge);
		wrongCompound1 = getBalancedIonicCompound(cationArray, (Math.floor(Math.random() * 3) + 1), anionArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		wrongCompound2 = getBalancedIonicCompound(anionArray, (Math.floor(Math.random() * 3) + 1), cationArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		wrongCompound3 = getBalancedIonicCompound(anionArray, (Math.floor(Math.random() * 3) + 1), cationArray, (Math.floor(Math.random() * 3) + 1)); //gohere813


		// $('#boxb').text(35);
		// $('#bwordb').text(35);
		var number = (Math.floor(Math.random() * 200));
		// var finalNum = number*Math.pow(10, -1*Math.floor(Math.random()*11));
		// finalNum=Number(Math.round(finalNum+'e3')+'e-3');
		var numbertwo = (Math.floor(Math.random() * 200));
		// var finalNumtwo = numbertwo*Math.pow(10, -1*Math.floor(Math.random()*11));
		// finalNumtwo=Number(Math.round(finalNumtwo+'e3')+'e-3');

		var coeff1 = ((Math.random() * 59.9999999 - 50));
		var mag1 = getMagnitude(11);
		var mag2 = getMagnitude(mag1);
		var solute = getRandomMolecule();
		var molarMass = getMolarMassText(solute);
		var formulaName = getCorrectChemicalFormula(solute);
		// the below text would have generated a random unit type.
		//thisUnitType = getRandomUnit();


		var units1 = getUnit(mag1) + "g";
		var units2 = getUnit(mag2) + "L";
		//units1 = number+"grams";
		//units2 = numbertwo+"Liters";
		//		var units3 = getMolaraMassText(getRandomMolecule());


		// $('#num1').text(toOurExponential(sigFigs(finalNum, 3)));
		// $('#den1').text(toOurExponential(sigFigs(finalNumtwo, 3)));

		// $('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " + number +" "+ units1 +" of "+ formulaName + " in " +  numbertwo+" " + units2 + " of water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");
		//$('#num1').text("What is the molar mass of " + balancedFormulaArray[0]+"?");
		var romanNumeral = "";
		if (cationArray[0].includes("Fe")) {
			if (cationCharge == 2) {
				romanNumeral = "(II)";
			} else if (cationCharge == 3) {
				romanNumeral = "(III)";
			}
			//$('#num1').text("What ionic compound do you get from " + cationArray[0] + romanNumeral+" and "+ anionArray[0]+"?");
		}
		// alert(selectedDirection);
		if (selectedDirection == "formulasToNames"){

			if (score>19){
		document.getElementById("num1").innerHTML = "what is the name of the ionic compound: " + balancedFormulaArray[0] + "?";
		}
		else{
		document.getElementById("num1").innerHTML = "What is the name of the ionic compound: " + balancedFormulaArray[0] + "?";
		}
		}
		else if (selectedDirection == "namesToFormulas"){
		if (score>19){
		document.getElementById("num1").innerHTML = "what is the formula for "+cationArray[3] + " " + anionArray[3]+ "?";
		}
		else{
		document.getElementById("num1").innerHTML = "What is the formula for "+cationArray[3] + " " + anionArray[3]+ "?";
		}
		}
		else{
		document.getElementById("num1").innerHTML = "You need to select either or both of 'Names to Forumals OR Formulas to Names'"; 
		}
		
		// removed this because it didn't have the charges built in. $('#num1').text("What ionic compound do you get from " + cationArray[0] + cationCharge+ "+ and "+ anionArray[0]+anionCharge+"-?");

		$('#num1 :not(script)').contents().filter(function () {
			return this.nodeType === 3;
		}).replaceWith(function () {
			return this.nodeValue.replace(/[0123456789.]/g, '<sub>$&</sub>');
		});

		//$('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " +toOurExponential(sigFigs(coeff1, 3))+ units1 " of "+ formulaName + " in " +  toOurExponential(sigFigs(coeff1, 3)) + units2 " of //water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");
		if (selectedDirection == "formulasToNames"){
				thisAnswer = cationArray[3] + " " + anionArray[3];
		}
		else if (selectedDirection == "namesToFormulas"){
				thisAnswer = balancedFormulaArray[0];
		}
		else{
		thisAnswer="Read the Directions";
		}
		// setupAnswers(mag1, mag2, number, numbertwo, molarMass, formulaName);
		// var givenAnswer = prompt("What is the name of the compound above?");
		// if (givenAnswer != null) {
		// if (givenAnswer == answer) {
		// score = score + 1;
		// $('#score').text("Score = " + score);
		// $('#scoremessage').text(specialMessage(score));
		// resetQuestion();
		// } else {
		// score = score - 1;
		// $('#score').text("Score = " + score);
		// $('#scoremessage').text(specialMessage(score));
		// anotherQuestion();
		// }
		// }
		

}
else if (selectedCategory=='Organic'){
		// the below code is for ion picking
		var randomunitnum3=(Math.floor(Math.random()*10)+1);
		var carbonNumber = randomunitnum3;
		//alert (cationCharge);
		//var cationArray = getRandomCation(cationCharge);
		//carbonNumber=1;
		if (carbonNumber==1){
		var randomunitnum2=(Math.floor(Math.random()*2))*3+1;
				}
		else{
		var randomunitnum2=(Math.floor(Math.random()*4)+1);
			}
		var organicQuality = randomunitnum2;
		//var anionArray = getRandomAnion(anionCharge);	
		//var balancedFormulaArray = getBalancedIonicCompound (cationArray, cationCharge, anionArray, anionCharge);

		
		// $('#boxb').text(35);
	
		//units1 = number+"grams";
		//units2 = numbertwo+"Liters";
//		var units3 = getMolaraMassText(getRandomMolecule());


		// $('#num1').text(toOurExponential(sigFigs(finalNum, 3)));		
		// $('#den1').text(toOurExponential(sigFigs(finalNumtwo, 3)));
		if (selectedDirection == "namesToFormulas"){
if (score>19){
	document.getElementById("num1").innerHTML=("what is the formula for "+getOrganicPrefix(carbonNumber)+getOrganicSuffix(organicQuality) +"?");		
}
else {
	
document.getElementById("num1").innerHTML=("What is the formula for "+getOrganicPrefix(carbonNumber)+getOrganicSuffix(organicQuality) +"?");		
}
		}
		else if (selectedDirection == "formulasToNames"){
if (score>19){
	document.getElementById("num1").innerHTML=("what is the chemical name for "+getOrganicFormula(carbonNumber, organicQuality)+"?");		
}
else {
	
document.getElementById("num1").innerHTML=("What is the chemical name for "+getOrganicFormula(carbonNumber, organicQuality)+"?");		
}		}
		else{
		document.getElementById("num1").innerHTML = "You need to select either or both of 'Names to Forumals OR Formulas to Names'"; 
		}


//$('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " +toOurExponential(sigFigs(coeff1, 3))+ units1 " of "+ formulaName + " in " +  toOurExponential(sigFigs(coeff1, 3)) + units2 " of //water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");


			// setupAnswers(mag1, mag2, number, numbertwo, molarMass, formulaName);
			if (selectedDirection == "namesToFormulas"){
				thisAnswer=getOrganicFormula(carbonNumber, organicQuality);
			}
					else if (selectedDirection == "formulasToNames"){
				
			thisAnswer=getOrganicPrefix(carbonNumber)+getOrganicSuffix(organicQuality);
		}
		else{
		thisAnswer="Read the Directions";
		}
			
			//setupAnswers(carbonNumber, organicQuality); 
}
else if (selectedCategory=='Covalent'){
// the below code is for ion picking
		// console.error ("yo");
		var randomunitnumprefix1 = (Math.floor(Math.random() * 10) + 1);
		var randomunitnumprefix2 = (Math.floor(Math.random() * 10) + 1);
		var randomunitnum5 = (Math.floor(Math.random() * 8) + 1);
		var randomunitnum6 = (Math.floor(Math.random() * 8) + 1);
		if (randomunitnum6==randomunitnum5){
		while(randomunitnum6==randomunitnum5){
		randomunitnum6 = (Math.floor(Math.random() * 8) + 1);
		}
		}
		var randomunitnum3 = (Math.floor(Math.random() * 2) + 1);
		var cationCharge = randomunitnum3;
		//alert (cationCharge);
		var cationArray = getRandomCation(cationCharge);
		var randomunitnum2 = (Math.floor(Math.random() * 2) + 1);
		var anionCharge = randomunitnum2;
		var anionArray = getRandomAnion(anionCharge);
		var balancedFormulaArray = getBalancedIonicCompound(cationArray, cationCharge, anionArray, anionCharge);
		wrongCompound1 = getBalancedIonicCompound(cationArray, (Math.floor(Math.random() * 3) + 1), anionArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		wrongCompound2 = getBalancedIonicCompound(anionArray, (Math.floor(Math.random() * 3) + 1), cationArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		wrongCompound3 = getBalancedIonicCompound(anionArray, (Math.floor(Math.random() * 3) + 1), cationArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		
		var covalentArray = generateCovalentCompoundStuff(randomunitnum5, randomunitnum6);


		// $('#boxb').text(35);
		// $('#bwordb').text(35);
		var number = (Math.floor(Math.random() * 200));
		// var finalNum = number*Math.pow(10, -1*Math.floor(Math.random()*11));
		// finalNum=Number(Math.round(finalNum+'e3')+'e-3');
		var numbertwo = (Math.floor(Math.random() * 200));
		// var finalNumtwo = numbertwo*Math.pow(10, -1*Math.floor(Math.random()*11));
		// finalNumtwo=Number(Math.round(finalNumtwo+'e3')+'e-3');

		var coeff1 = ((Math.random() * 59.9999999 - 50));
		var mag1 = getMagnitude(11);
		var mag2 = getMagnitude(mag1);
		var solute = getRandomMolecule();
		var molarMass = getMolarMassText(solute);
		var formulaName = getCorrectChemicalFormula(solute);
		// the below text would have generated a random unit type.
		//thisUnitType = getRandomUnit();


		var units1 = getUnit(mag1) + "g";
		var units2 = getUnit(mag2) + "L";
		//units1 = number+"grams";
		//units2 = numbertwo+"Liters";
		//		var units3 = getMolaraMassText(getRandomMolecule());


		// $('#num1').text(toOurExponential(sigFigs(finalNum, 3)));
		// $('#den1').text(toOurExponential(sigFigs(finalNumtwo, 3)));

		// $('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " + number +" "+ units1 +" of "+ formulaName + " in " +  numbertwo+" " + units2 + " of water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");
		//$('#num1').text("What is the molar mass of " + balancedFormulaArray[0]+"?");
		var romanNumeral = "";
		if (cationArray[0].includes("Fe")) {
			if (cationCharge == 2) {
				romanNumeral = "(II)";
			} else if (cationCharge == 3) {
				romanNumeral = "(III)";
			}
			//$('#num1').text("What ionic compound do you get from " + cationArray[0] + romanNumeral+" and "+ anionArray[0]+"?");
		
		}
		var randomunitnumprefixForQuestion1=""+randomunitnumprefix1;
		if (randomunitnumprefix1==1){
		randomunitnumprefixForQuestion1="";
		}
		else{
		randomunitnumprefixForQuestion1=""+ randomunitnumprefix1;
		}
		var randomunitnumprefixForQuestion2="";
		if (randomunitnumprefix2==1){
		randomunitnumprefixForQuestion2="";
		}
		else{
		 randomunitnumprefixForQuestion2=""+ randomunitnumprefix2;
		}
		//alert("yo"+randomunitnumprefix1);
		if (selectedDirection == "namesToFormulas"){
		if (score>19){
		document.getElementById("num1").innerHTML = "what is the fromula for " + getCovalentName(randomunitnumprefix1, covalentArray[0], randomunitnumprefix2, covalentArray[1])+"?"+"<p>"+"<span style='font-size: 14px'>(disclaimer, not all the compounds here are real compounds)</span>";
		}
		else{
		document.getElementById("num1").innerHTML = "What is the fromula for " + getCovalentName(randomunitnumprefix1, covalentArray[0], randomunitnumprefix2, covalentArray[1])+"?"+"<p>"+"<span style='font-size: 14px'>(disclaimer, not all the compounds here are real compounds)</span>";
		}
		}
		else if (selectedDirection == "formulasToNames"){
		if (score>19){
		document.getElementById("num1").innerHTML = "what is the name of the covalent compound: " + getCovalentSymbol(covalentArray[0]) + "<sub>"+randomunitnumprefixForQuestion1+"</sub>" + getCovalentSymbol(covalentArray[1]) + "<sub>"+randomunitnumprefixForQuestion2+"</sub>"+ "?"+"<p>"+"<span style='font-size: 14px'>(disclaimer, not all the compounds here are real compounds)</span>";
		}
		else{
		document.getElementById("num1").innerHTML = "What is the name of the covalent compound: " + getCovalentSymbol(covalentArray[0]) + "<sub>"+randomunitnumprefixForQuestion1+"</sub>" + getCovalentSymbol(covalentArray[1]) + "<sub>"+randomunitnumprefixForQuestion2+"</sub>"+ "?"+"<p>"+"<span style='font-size: 14px'>(disclaimer, not all the compounds here are real compounds)</span>";
		}
		}
		else{
		document.getElementById("num1").innerHTML = "You need to select either or both of 'Names to Forumals OR Formulas to Names'"; 
		}
		// removed this because it didn't have the charges built in. $('#num1').text("What ionic compound do you get from " + cationArray[0] + cationCharge+ "+ and "+ anionArray[0]+anionCharge+"-?");

		// $('body :not(script)').contents().filter(function () {
			// return this.nodeType === 3;
		// }).replaceWith(function () {
			// return this.nodeValue.replace(/[0123456789.]/g, '<sub>$&</sub>');
		// });

		//$('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " +toOurExponential(sigFigs(coeff1, 3))+ units1 " of "+ formulaName + " in " +  toOurExponential(sigFigs(coeff1, 3)) + units2 " of //water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");

		//thisAnswer = cationArray[3] + " " + anionArray[3];
		// console.error(randomunitnumprefix1);
		// console.error(randomunitnumprefix2);
		// console.error(covalentArray[0]);
		// console.error(covalentArray[1]);
		if (selectedDirection == "namesToFormulas"){
		thisAnswer=	getCovalentSymbol(covalentArray[0]) + "<sub>"+randomunitnumprefixForQuestion1+"</sub>" + getCovalentSymbol(covalentArray[1]) + "<sub>"+randomunitnumprefixForQuestion2+"</sub>";
		}
				else if (selectedDirection == "formulasToNames"){
				
		thisAnswer=	getCovalentName(randomunitnumprefix1, covalentArray[0], randomunitnumprefix2, covalentArray[1]);
		}
		else{
		thisAnswer="Read the Directions";
		}
		//alert(thisAnswer);
		// setupAnswers(mag1, mag2, number, numbertwo, molarMass, formulaName);
		// var givenAnswer = prompt("What is the name of the compound above?");
		// if (givenAnswer != null) {
		// if (givenAnswer == answer) {
		// score = score + 1;
		// $('#score').text("Score = " + score);
		// $('#scoremessage').text(specialMessage(score));
		// resetQuestion();
		// } else {
		// score = score - 1;
		// $('#score').text("Score = " + score);
		// $('#scoremessage').text(specialMessage(score));
		// anotherQuestion();
		// }
		// }
}
else if (selectedCategory=="Acid"){
			// the below code is for ion picking
		var randomunitnum3 = (Math.floor(Math.random() * 4) + 1);
		var cationCharge = 1;
		//alert (cationCharge);
		var cationArray = ["H", 1.01, false, "Hydrogen"];
		var randomunitnum2 = (Math.floor(Math.random() * 3) + 1);
		var anionCharge = randomunitnum2;
		var anionArray = getRandomAnion(anionCharge);
				//console.log(anionArray[4]);
while (anionArray && anionArray[4] === "pick another") {
    anionArray = getRandomAnion(anionCharge);
     // console.log("Retry #" + anionArray, "| index 4:", JSON.stringify(anionArray?.[4]));
}
		var balancedFormulaArray = getBalancedIonicCompound(cationArray, cationCharge, anionArray, anionCharge);
		wrongCompound1 = getBalancedIonicCompound(cationArray, (Math.floor(Math.random() * 3) + 1), anionArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		wrongCompound2 = getBalancedIonicCompound(anionArray, (Math.floor(Math.random() * 3) + 1), cationArray, (Math.floor(Math.random() * 3) + 1)); //gohere813
		wrongCompound3 = getBalancedIonicCompound(anionArray, (Math.floor(Math.random() * 3) + 1), cationArray, (Math.floor(Math.random() * 3) + 1)); //gohere813


		// $('#boxb').text(35);
		// $('#bwordb').text(35);
		var number = (Math.floor(Math.random() * 200));
		// var finalNum = number*Math.pow(10, -1*Math.floor(Math.random()*11));
		// finalNum=Number(Math.round(finalNum+'e3')+'e-3');
		var numbertwo = (Math.floor(Math.random() * 200));
		// var finalNumtwo = numbertwo*Math.pow(10, -1*Math.floor(Math.random()*11));
		// finalNumtwo=Number(Math.round(finalNumtwo+'e3')+'e-3');

		var coeff1 = ((Math.random() * 59.9999999 - 50));
		var mag1 = getMagnitude(11);
		var mag2 = getMagnitude(mag1);
		var solute = getRandomMolecule();
		var molarMass = getMolarMassText(solute);
		var formulaName = getCorrectChemicalFormula(solute);
		// the below text would have generated a random unit type.
		//thisUnitType = getRandomUnit();


		var units1 = getUnit(mag1) + "g";
		var units2 = getUnit(mag2) + "L";
		//units1 = number+"grams";
		//units2 = numbertwo+"Liters";
		//		var units3 = getMolaraMassText(getRandomMolecule());


		// $('#num1').text(toOurExponential(sigFigs(finalNum, 3)));
		// $('#den1').text(toOurExponential(sigFigs(finalNumtwo, 3)));

		// $('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " + number +" "+ units1 +" of "+ formulaName + " in " +  numbertwo+" " + units2 + " of water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");
		//$('#num1').text("What is the molar mass of " + balancedFormulaArray[0]+"?");
		var romanNumeral = "";
		if (cationArray[0].includes("Fe")) {
			if (cationCharge == 2) {
				romanNumeral = "(II)";
			} else if (cationCharge == 3) {
				romanNumeral = "(III)";
			}
			//$('#num1').text("What ionic compound do you get from " + cationArray[0] + romanNumeral+" and "+ anionArray[0]+"?");
		}
		
if (selectedDirection == "namesToFormulas"){
		if (score>19){
		document.getElementById("num1").innerHTML = "what is the formula for "+anionArray[4]+"?";
		}
		else{
		document.getElementById("num1").innerHTML = "What is the formula for "+anionArray[4]+"?";
		}
}
else if (selectedDirection == "formulasToNames"){
			if (score>19){
		document.getElementById("num1").innerHTML = "what is the name of the acid: " + balancedFormulaArray[0] + "?";
		}
		else{
		document.getElementById("num1").innerHTML = "What is the name of the acid: " + balancedFormulaArray[0] + "?";
		}
		}
		else{
		document.getElementById("num1").innerHTML = "You need to select either or both of 'Names to Forumals OR Formulas to Names'"; 
		}
		// removed this because it didn't have the charges built in. $('#num1').text("What ionic compound do you get from " + cationArray[0] + cationCharge+ "+ and "+ anionArray[0]+anionCharge+"-?");

		$('#num1 :not(script)').contents().filter(function () {
			return this.nodeType === 3;
		}).replaceWith(function () {
			return this.nodeValue.replace(/[0123456789.]/g, '<sub>$&</sub>');
		});

		//$('#num1').text("What is the molarity of a "+formulaName+" solution do we get when we mix " +toOurExponential(sigFigs(coeff1, 3))+ units1 " of "+ formulaName + " in " +  toOurExponential(sigFigs(coeff1, 3)) + units2 " of //water? (" +formulaName+" has a molar mass of " + molarMass+" grams/mole)");
if (selectedDirection == "namesToFormulas"){
		thisAnswer = balancedFormulaArray[0];
}
		else if (selectedDirection == "formulasToNames"){
				thisAnswer = anionArray[4];
		}
		else{
		thisAnswer="Read the Directions";
		}
		// setupAnswers(mag1, mag2, number, numbertwo, molarMass, formulaName);
		// var givenAnswer = prompt("What is the name of the compound above?");
		// if (givenAnswer != null) {
		// if (givenAnswer == answer) {
		// score = score + 1;
		// $('#score').text("Score = " + score);
		// $('#scoremessage').text(specialMessage(score));
		// resetQuestion();
		// } else {
		// score = score - 1;
		// $('#score').text("Score = " + score);
		// $('#scoremessage').text(specialMessage(score));
		// anotherQuestion();
		// }
		// }

}

	};

	var anotherQuestion = function (answer) {
		//	var givenAnswer = prompt("What is the name of the compound above?");
		if (givenAnswer != null) {
			if (givenAnswer == answer) {
				score = score + 1;
				addLevelCompleted(whatnameis, m+"/"+d+"/"+y, parseInt(score));
				$('#score').text("Score = " + score);
				$('#scoremessage').text(specialMessage(score));
				resetQuestion();
			} else {
				score = score - 1;
				$('#score').text("Score = " + score);
				$('#scoremessage').text(specialMessage(score));
				anotherQuestion();
			}
		}
	}
	$('#givenAnswer').keypress(function (e) {
		if (e.keyCode == 13)
			$('#submitButton').click();
	});
	$('#submitButton').click(function () {
		//alert (thisAnswer);
		var givenAnswer = document.getElementById("givenAnswer").value;
		//console.log(((("" + thisAnswer).toUpperCase().replace(/\s/g, '')).replace('<sub>', '')).replace('</sub>',''));
		if (givenAnswer != null) {
			if (("" + givenAnswer).toUpperCase().replace(/\s/g, '').replace('LUMINIUM', 'LUMINUM') == ("" + thisAnswer)
    .replace(/<\/?sub>/gi, '') // removes ALL <sub>, </sub>, <SUB>, </SUB>
    .replace(/\s/g, '')
    .toUpperCase()
) {
				score = score + 1;
				addLevelCompleted(whatnameis, m+"/"+d+"/"+y, parseInt(score));
				$('#score').text("Score = " + score);
				$('#scoremessage').text(specialMessage(score));
				document.getElementById("givenAnswer").value = "";
			} else {
				alert("You wrote: " + givenAnswer + ". The correct answer was " + thisAnswer);
				score = score - 1;
				$('#score').text("Score = " + score);
				$('#scoremessage').text(specialMessage(score));
				//anotherQuestion();
				document.getElementById("givenAnswer").value = "";
			}
			resetQuestion();
		}
	});

	if ($('#num1:contains(704)')) {
		// $('#bwordb').text(35);
		resetQuestion();
	}

	// $('btna').attr('checked')=false;
	$('.ansbox').hover(function () {
		// $(this).text("hi");
		$(this).addClass("highlighted");

		// if (((this).hasID('footer'))){
		// 	$(this).text("hi");
		// }
	},

		function () {
		$(this).removeClass("highlighted");

	});
	$('div').click(function () {
		// $('#bwordb').text(answer);
		if ($(this).hasClass('answer')) { //children('p').contains(answer)){// p.text("hello"));
			// $('#bwordb').text(answer);
			score = score + 1;
				addLevelCompleted(whatnameis, m+"/"+d+"/"+y, parseInt(score));
			$('#score').text("Score = " + score);
			$('#scoremessage').text(specialMessage(score));
			$(this).removeClass("highlighted");
			resetQuestion();
			// $('#bwordb').text(35);
		} else if ($(this).hasClass('wrongAnswer')) { //children('p').contains(answer)){// p.text("hello"));
			// $('#bwordb').text(answer);
			$(this).addClass('wrong');
			$(this).removeClass('wrongAnswer');
			score = score - 1;
			$('#score').text("Score = " + score);
			$('#scoremessage').text(specialMessage(score));
			// $('#bwordb').text(35);
		}

		// if (times<5){
		// 	$('<li>').text("You are awesome, don't worry").appendTo('ul');
		// }
		// else if (times<10){
		// $('li').remove();
		// 	$('<li>').text("You are insecure, clicking too much, now you should be worrying... also that is beginning to hurt, stop poking me").appendTo('ul');
		// }
		// else if (times<11){
		// $('<li>').text("OK, Now I am Ignoring You!").appendTo('ul');

		// }

		// times=times+1;


		// $('p').text("hi");
		// if ($('#btna').attr('checked',true)){
		// 	$('#ta').text("a");
		// }
		// else{$('#choicea').text("");
		// }
		// }if ($('#btnb').attr("checked", true)){
		// 	$('#choiceb').text("yayyb");
		// }if ($('#btnc').attr("checked", true)){
		// 	$('#choicec').text("yayyc");
		// }if ($('#btnd').attr("checked", true)){
		// 	$('#choiced').text("yayyd");
		// 	}
	});
		var thisAppNum = 1020;
		$('#scoreButton').click(function () {
		//alert (thisAnswer);
		alert (" You, "+whatnameis+" got a score of "+score + " on "+ m + " / " + d + " / " + y +" on app " + thisAppNum);
		});
});