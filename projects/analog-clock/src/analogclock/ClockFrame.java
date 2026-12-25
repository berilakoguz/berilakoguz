package analogclock;

import javax.swing.JFrame;

public class ClockFrame extends JFrame {

    public ClockFrame() {
       
        setTitle("Analog Clock Visualization"); 
        setSize(600, 600);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE); 
        setLocationRelativeTo(null); 

       
        ClockPanel panel = new ClockPanel();
        add(panel);

        
        setVisible(true);

        
        startAnimationLoop(panel);
    }

    private void startAnimationLoop(ClockPanel panel) {
        
        while (true) {
            
            panel.repaint();

            try {
                
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }

    public static void main(String[] args) {
        
        new ClockFrame();
    }
}
