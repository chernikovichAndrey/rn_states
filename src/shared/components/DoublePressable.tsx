import { Pressable, PressableProps } from 'react-native';
import { useRef } from 'react';

type Props = PressableProps & {
  onPress: () => void;
  onDoublePress: () => void;
  delay?: number;
};

export const DoublePressable = ({
  children,
  onPress,
  onDoublePress,
  delay = 300,
  ...props
}: Props) => {
  const lastTap = useRef<number>(0);
  const tapTimeout = useRef<NodeJS.Timeout | null>(null);

  const handlePress = () => {
    const now = Date.now();

    if (lastTap.current && now - lastTap.current < delay) {
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
        tapTimeout.current = null;
      }
      lastTap.current = 0;
      onDoublePress();
    } else {
      lastTap.current = now;
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
      }
      tapTimeout.current = setTimeout(() => {
        onPress();
        tapTimeout.current = null;
      }, delay);
    }
  };

  return (
    <Pressable onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
};
