function write()
{
    console.log("Write");

    let TitleIN = document.querySelector('input[name="Title"]:checked').value;

    let Num1 = document.getElementById('Num1').value;
    let Adject = document.getElementById('Adject').value;
    let Act1 = document.getElementById('Act1').value;
    let Hang = document.getElementById('Hang').value;
    let Hobby1 = document.getElementById('Hobby1').value;
    let Name2 = document.getElementById('Name2').value;

    let MainChar = document.getElementById('MainChar').value;
    let Thing1 = document.getElementById('Thing1').value;
    let Friend = document.getElementById('Friend').value;
    let Num2 = document.getElementById('Num2').value;
    let Move = document.getElementById('Move').value;
    let Ads = document.getElementById('Ads').value;
    let Greet = document.getElementById('Greet').value;

    let Acted = document.getElementById('Acted').value;
    let MedCon = document.getElementById('MedCon').value;
    let Feels = document.getElementById('Feels').value;
    let Order = document.getElementById('Order').value;
    let Place = document.getElementById('Place').value;
    let Hobby2 = document.getElementById('Hobby2').value;
    console.log(TitleIN);



    document.getElementById('Output').innerHTML = `<h3>${Num1} years ago, there was a ${Adject} ${MainChar} who was the best in the land at making ${Thing1}. One day the ${MainChar} was ${Acted} and was left suffering from ${MedCon}. Because of ${MedCon} the ${MainChar} could not practice their craft and fell into a state of ${Feels}. Overcome with ${Feels} the ${MainChar} decided to ${Act1}, but on their way, they ran into their friend ${Friend} who realized how their friend was feeling and decided to take them to the ${Hang}. 

At the ${Hang} they got ${Num2} ${Order} and talked about their feelings. It turns out ${Friend} had also been suffering from ${MedCon}, but instead of giving up their friend had found a new passion, ${Hobby1}. The ${MainChar}, realizing the error of their ways, tries out ${Hobby1} with ${Friend} but discovers that it isn't for them. Sad, the ${MainChar} ${Move} to ${Place} and sees a ${Ads} for ${Hobby2}. The ${MainChar} looks at the ${Ads} intrigued and decides to try it out. 

When the ${MainChar} arrives at ${Hobby2}, everyone welcomes them. The instructor, ${TitleIN} ${Name2} was super friendly and gave the ${MainChar} a ${Greet}. Eventually the ${MainChar} grew to love ${Hobby2} and became the best in the whole land.</h3>`;
}