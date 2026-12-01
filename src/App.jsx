import { useState } from "react";
import title from './assets/Title.svg'
import temp from './assets/temp.png'

function App() {
    let questions = [
        {
            id: 1,
            title: "Bo'rini rangi qanday rang?",
            answer: ['qizil', 'oq', 'yashil'],
            correct: 1
        },

        {
            id: 2,
            title: "Dasturchi nima qiladi",
            answer: ['Dehqonchilik qiladi', "Faqat o'yinlar o'ynaydi", 'Dastur yaratadi'],
            correct: 2
        },

        {
            id: 3,
            title: "Quyoshni orasidagi masofa necha kilametr",
            answer: ['1 astranamik km', "2000 mln km", '2004000km'],
            correct: 0
        },

        {
            id: 4,
            title: "O‘zbekistonning poytaxti qaysi shahar?",
            answer: ["Samarqand", "Toshkent", "Los-Angles"],
            correct: 1
        },

        {
            id: 5,
            title: "Dunyodagi eng katta qit’a qaysi?",
            answer: ["Afrika", "Osiyo", "Yevropa"],
            correct: 1
        },

        {
            id: 6,
            title: "Bir sutkada necha soat bor?",
            answer: ["12 soat", "24 soat", "48 soat"],
            correct: 1
        },

        {
            id: 7,
            title: "O‘zbekiston bayrog‘ida nechta rang mavjud?",
            answer: ["3 ta", "4 ta", "15 ta"],
            correct: 1
        },

        {
            id: 8,
            title: "Yer Quyosh atrofini qancha vaqtda aylanib chiqadi?",
            answer: ["100 oyda", "1 yilda", "10 yilda"],
            correct: 1
        },

        {
            id: 9,
            title: "Suvning muzlash harorati necha °C?",
            answer: ["0°C", "50°C", "100°C"],
            correct: 0
        },

        {
            id: 10,
            title: "Dunyodagi eng baland tog‘ qaysi?",
            answer: ["Everest", "Vodiy tog'lari", "Alp tog‘lari"],
            correct: 0
        },

        {
            id: 11,
            title: "O‘zbekiston qaysi qit’ada joylashgan?",
            answer: ["Osiyo", "Afrika", "Amerika"],
            correct: 0
        },

        {
            id: 12,
            title: "7 × 8 nechaga teng?",
            answer: ["54", "565", "64"],
            correct: 1
        },

        {
            id: 13,
            title: "Inson nafas olish uchun asosan qaysi gazdan foydalanadi?",
            answer: ["Kislorod", "Karbonat angidrid", "Vodorod"],
            correct: 0
        },

        {
            id: 13,
            title: "Qaysi sayyora Qizil sayyora deb ataladi?",
            answer: ["Mars", "Venera", "Yupiter"],
            correct: 0
        },

        {
            id: 14,
            title: "Dunyodagi eng katta okean qaysi?",
            answer: ["Atlantika okeani", "Tinch okeani", "Orol dengizi"],
            correct: 1
        },

        {
            id: 15,
            title: "Bir yilda nechta oy bor?",
            answer: ["10 ta", "12 ta", "14 ta"],
            correct: 1
        },

        {
            id: 16,
            title: "Eng katta quruqlik hayvoni qaysi?",
            answer: ["Fil", "Sichqon", "Jirafa"],
            correct: 0
        },

        {
            id: 17,
            title: "Qaysi fasldan keyin yoz keladi?",
            answer: ["Avgust", "Bahor", "Kuz"],
            correct: 1
        },

        {
            id: 18,
            title: "100 ning yarmi nechaga teng?",
            answer: ["25", "50", "50.1"],
            correct: 1
        },

        {
            id: 19,
            title: "Qaysi metall magnitga tortiladi?",
            answer: ["Temir", "Oltin", "Loy"],
            correct: 0
        },

        {
            id: 20,
            title: "O‘zbekistonning mashhur tarixiy shaharlaridan biri qaysi?",
            answer: ["Samarqand", "London", "Tokio"],
            correct: 0
        },

        {
            id: 21,
            title: "O‘zbekistonning milliy valyutasi nima?",
            answer: ["So‘m", "Dollar", "Qog'oz"],
            correct: 0
        },

        {
            id: 22,
            title: "Bir kilometrda necha metr bor?",
            answer: ["10 metr", "1000 metr", "10000 metr"],
            correct: 1
        },

        {
            id: 23,
            title: "Qaysi sayyora Quyosh tizimidagi eng katta sayyora?",
            answer: ["Saturn", "Mars", "Yupiter"],
            correct: 2
        },

        {
            id: 24,
            title: "O‘zbekiston bayrog‘ida nechta yulduz bor?",
            answer: ["10 ta", "12 ta", "15 ta"],
            correct: 1
        },

        {
            id: 25,
            title: "Dunyodagi eng baland hayvon qaysi?",
            answer: ["Mushuk", "Jirafa", "Tuya"],
            correct: 1
        },

        {
            id: 26,
            title: "9 × 9 nechaga teng?",
            answer: ["Hohlagan", "81", "90"],
            correct: 1
        },

        {
            id: 27,
            title: "Qaysi faslda barglar sarg‘ayib to‘kiladi?",
            answer: ["Bahor", "Dekabr", "Kuz"],
            correct: 2
        },

        {
            id: 28,
            title: "Yerning shakli qanday?",
            answer: ["Tekis", "Dumaloq", "Uchburchak"],
            correct: 1
        },

        {
            id: 29,
            title: "Dunyodagi eng uzun daryo qaysi?",
            answer: ["Nil", "Zarafshon", "Sirdaryo"],
            correct: 0
        },

        {
            id: 30,
            title: "Bir soatda necha daqiqa bor?",
            answer: ["3000 daqiqa", "60 daqiqa", "5 sekund"],
            correct: 1
        }


    ]

    const [count, setCount] = useState(0)
    const [select, setSelect] = useState(null)
    const [correct, setCorrect] = useState(0)
    const [remained, setRemained] = useState(questions.length)
    const [page, setPage] = useState(1)

    function nextQuestion(index) {


        setSelect(index)
        console.log(select);

    }



    function steped() {
        if (select == null) {

            return
        }
        setPage(page + 1)
        setRemained(remained - 1)


        setCount(count + 1)
        setSelect(null)

    }







    const question = questions[count]


    return (

        <div className="body">



            <div className="max-w-[1440px]   border-amber-50 border-[] bg-[#0F0D16] mt-1.5 container ">
                <div className="flex justify-between">
                    <h1 className="text-[30px] font-bold mt-[78px] text-white "> NestJS, Prisma и Git</h1>

                    <div className="w-[96px] h-[96px] bg-emerald-800 mt-[56px]  rounded-[100px]">O%</div>
                </div>

                <div className="flex mt-[40px] gap-2.5">
                    <div className="w-[233px] h-[65px] bg-[#18151F] border-[#2A2536] rounded-[14px] border-1">
                        <p className="text-white mt-[10px] ml-[14px] text-[12px] text-[#9C95B0]">Вопрос</p>
                        <h3 className="text-white font-bold text-[20px] ml-[14px]">{page} / {remained}</h3>
                    </div>

                    <div className="w-[233px] h-[65px] bg-[#18151F] border-[#2A2536] rounded-[14px] border-1">
                        <p className="text-white mt-[10px] ml-[14px] text-[12px] text-[#9C95B0]">Осталось</p>
                        <h3 className="text-white font-bold text-[#FF4D74] text-[20px] ml-[14px]">{remained}</h3>
                    </div>


                    <div className="w-[233px] h-[65px] bg-[#18151F] border-[#2A2536] rounded-[14px] border-1">
                        <p className="text-white mt-[10px] ml-[14px] text-[12px] text-[#9C95B0]">Правильных</p>
                        <h3 className="text-white font-bold text-[#FF4D74] text-[20px] ml-[14px]">{correct}</h3>
                    </div>

                </div>

                <div className="flex gap-[6px] mt-5">


                    {questions.map((item, index) => (

                        <div className="step max-w-[66px] w-full h-[11px] bg-[#2A2536] rounded-[99px]"></div>


                    ))

                    }

                </div>

            </div>







            <div className="w-[720px] mx-auto w-[720px] mt-5 bg-[#18151F] border-[#2A2536] rounded-[14px] border-1">


                {count == questions.length ? <h1>Savollar tugadi</h1> : <div>

                    <h1 className="text-white text-[22px] font-bold mt-[32px] ml-[32px] mb-[18px]">{question.title}</h1>

                    {question.answer.map((item, i) => (
                        <button onClick={() => nextQuestion(i)} className={`${i == select ? 'active' : ''
                            } border mr-2.5 text-white ml-8 font-semibold text-left pl-[16px] mt-2.5 btn w-[654px] h-[60px] border-[1.5px]  border-[#2A2536] rounded-2xl bg-[#18151F]  `}>{item}</button>
                    ))
                    }

                </div>}

                <div className="text-right pr-[32px]">

                    <button onClick={steped} className="text-white mt-[20px]  btm bg-[#FF4D74] mb-[32px] w-[127px] h-[50px] rounded-[14px]  ">Ответить</button>

                </div>
            </div>






















            <div>
                <div className="container">


                    <div className="flex justify-between flex">
                        <h1 className="text-[30px] font-bold mt-[78px] text-white "> NestJS, Prisma и Git</h1>
                        <div className="w-[96px] h-[96px] bg-emerald-800 mt-[56px]  rounded-[100px]">O%</div>
                    </div>

                    <div className="flex">
                        {questions.map((item, index) => (

                            <div className=" mt-5 mb-5 max-w-[66px]  w-full h-[11px] bg-[#2A2536] rounded-[99px]"></div>


                        ))
                        }
                    </div>
                </div>



                <div className="w-[700px]  mx-auto w-[720px] mt-5 bg-[#18151F] border-[#2A2536] rounded-[14px] border-1">


                    <div className="w-[180px] h-[180px] ml-[269px] mt-[62px]  bg-blue-950 rounded-[100px]"></div>


                    <h1 className="text-[30px] font-bold mt-[78px] ml-[198px] mt-[14px] text-white ">Отличный результат</h1>


                    <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div>
                    <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div> <div className="w-[654px] ml-[32px] mt-[14px] h-[60px] bg-[#221E2C] flex gap-[12px] rounded-[12px]">
                        <div className="w-[22px] mt-1.5 ml-1.5 h-[22px] pl-[5px] bg-[#ff2802]  rounded-[12px]">X</div>

                        <h1 className="text-white mt-1.5">1. Какой командой устанавливается Nest CLI глобально?</h1>
                    </div>


                    <button className="text-white mt-[20px] ml-[273px] mt-[14px]  btm bg-[#FF4D74] mb-[32px] w-[127px] h-[50px] rounded-[14px]  ">Ответить</button>





                </div>









            </div>




        </div>
















    )

}

export default App;