public class second {
    public static void Pairs(int number[]){
        int tp = 0;
        for(int i=0; i<number.length; i++){
            for(int j = i+1; j< number.length; j++){
                System.out.print("(" + number[i] + "," + number[j] + ")");
                tp ++;
            }
            System.out.println();
        };
        
        System.out.println("total pairs: " + tp);
    }
    public static void main(String[] args) {
        System.out.println("This is second file");
        int number [] = {2,4,6,8,10};
        Pairs(number);
    }
    
}
