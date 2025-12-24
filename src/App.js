import logo from './logo.svg';
import './App.css';
import {useState} from 'react';
import {useEffect} from 'react';

function App() {
  const cells = Array.from({length:625});
  const [snake, setSnake] = useState([210]);
  const gridsize = 25;
  const total_cells = gridsize * gridsize;
  const [direction, setDirection] = useState('right');

  const isWall = (index) => {
    const top = index < gridsize;
    const bottom = index >= total_cells - gridsize;
    const left = index % gridsize === 0;
    const right = index % gridsize === gridsize - 1 ;
      
    return top || bottom || left || right;
  };

   const generateFood = (snakeBody) => {
      let newFood;
      do {
        newFood = Math.floor(Math.random() * 625);
      } while (
        snakeBody.includes(newFood) ||
        isWall(newFood)
      );
      return newFood;
  };
  const [food, setFood] = useState(() => generateFood([210]));
  const [score, setScore] = useState(0);
  const getRandomColor = () => {
      const colors = [
    '#c12d2dff', 
    '#ff9800',
    '#f9e106ff',
    '#4caf50', 
    '#01a7f4ff',
    '#d700fdff', 
  ];
  return colors[Math.floor(Math.random() * colors.length)];
  };
  const [foodColor, setFoodColor] = useState(getRandomColor());
  const [snakeColor, setSnakeColor] = useState('white');
  const [isPause,setIsPause] = useState(false);

 
  useEffect(() => {
    if (isPause) return;

    const interval = setInterval(() => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        let newHead = head;

        

        if (direction === 'right') newHead = head + 1;
        if (direction === 'left' ) newHead = head - 1;
        if (direction === 'down') newHead = head + 25;
        if (direction === 'up') newHead = head - 25; 

        if (newHead === food ) {
          setFood(generateFood(prevSnake));
          setFoodColor(getRandomColor());
          setScore(prev => prev + 1);
          setSnakeColor(foodColor);

          return [newHead, ...prevSnake];
        }

        if (isWall(newHead)) {
          alert('Game Over! You hit the wall');
          setSnake([210]);
          setDirection('right');
          setScore(0);
          setFood(generateFood([210]));
          setSnakeColor('white');
          return [210];
          
        }

        if(prevSnake.slice(0,-1).includes(newHead)){
          alert('Game Over');
          setSnake([210]);
          setDirection('right');
          setScore(0);
          setFood(generateFood([210]));
          setSnakeColor('white');
          return [210];
        }


        return [newHead, ...prevSnake.slice(0, -1)];
      });
    }, 300);

    return () => clearInterval(interval);
  }, [direction,isPause]);


  

  useEffect (() => {

    const handleKeyDown = (e) => {
      e.preventDefault();

      
      if (e.key === 'p') {
        setIsPause(prev => !prev);
        return;
      };

      if (e.key === 'ArrowUp' && direction !== 'down'){
        setDirection('up');
      }
      if (e.key === 'ArrowDown' && direction !== 'up'){
        setDirection('down');
      }
      if (e.key === 'ArrowRight' && direction !== 'left'){
        setDirection('right');
      }
      if (e.key === 'ArrowLeft' && direction !== 'right'){
        setDirection('left');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown',handleKeyDown);
  },[direction, isPause]);

  
  return (
    <div style={styles.maincontainer}>
      <div style={styles.titlewrapper}>
        <h1>SNAKE GAME</h1>
      </div>
      <div style={styles.wrapper}>
        
        <div className="gridboard" style={styles.gridboard}>
          {cells.map((_,index) =>{
            const wall = isWall(index);
            const isSnake = snake.includes(index);
            const isFood = index === food;
            return (
           <div
              key={index}
              style={{
                ...styles.cell,
                backgroundColor: wall
                  ? '#ffffffff'       // wall color
                  : isSnake
                  ? snakeColor
                  : 'black',
                position: 'relative'
              }}
            >

              {index === snake[0] && (
                <>
                <div style={styles.eyeLeft}></div>
                <div style={styles.eyeRight}></div>
                </>
              )}

              {isFood && (<div
                style={{
                  ...styles.apple,
                  backgroundColor: foodColor
                }}
              />)}

        
            </div>
            );
          })}
        </div>
        
        <h1 style={styles.scoretitle}>SCORE : {score}</h1>
      </div>
    </div>
  );
}

const styles = {
   maincontainer : {
    display : 'flex',
    flexDirection : 'column',
    justifyContent : 'center',
    alignItems : 'center',
  },

  gridboard : {
    display: "grid",
    gridTemplateColumns: "repeat(25, 1fr)",
    gridTemplateRows: "repeat(25, 1fr)", 
    height : '625px',
    width : '625px',
    marginBottom : '20px',
   
    
  },
 cell: {
  border: "5px solid",
  boxSizing: "border-box",
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
},

wrapper: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection : 'column',
    alignItems: 'center',
    height : '700px',
    weight : '700px'
},
  titlewrapper:{
    display : 'flex',
    fontSize : '25px',
    marginBottom : '30px',

  },
  scoretitle:{
    fontSize : '20px',
    color : '#000000',
    marginBottom : '100px'
  },
  eyeLeft: {
  width: '5px',
  height: '5px',
  backgroundColor: 'pink',
  borderRadius: '50%',
  position: 'absolute',
  top: '20%',
  left: '55%',
},
eyeRight: {
  width: '5px',
  height: '5px',
  backgroundColor: 'pink',
  borderRadius: '50%',
  position: 'absolute',
  top: '20%',
  right: '55%',
},

apple: {
  width: '70%',
  height: '70%',
  margin: 'auto',
}


} ;

export default App;
