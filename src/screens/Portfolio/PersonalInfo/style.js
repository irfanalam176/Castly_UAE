import { StyleSheet } from "react-native";
import { colors } from "../../../utils/colors";

export const styles = StyleSheet.create({
    body: {
        paddingHorizontal: 24
    },
    logoHeaderContainer: {
        marginTop: 20
    },
    shoeSizeContainer: {
        marginVertical: 20,
    },
    lineContainer: {
        paddingVertical: 10,
    },
    line: {
        height: 1,
        borderWidth: 1,
        borderColor: colors.gray,
    },
    dropdown: {
        height: 56,
        borderColor: colors.gray,
        borderWidth: 1,
        borderRadius: 12,
        paddingRight: 20,
        paddingLeft: 12,
        paddingVertical: 12,
        backgroundColor: colors.white,
        // shadowColor: colors.black,
        // shadowOffset: {
        //     width: 0,
        //     height: 2,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 3.84,
        // elevation: 5,
    },
    unitContainer: {
        height: 56,
        width: '18%',
        alignSelf: 'flex-end',
        justifyContent: 'center',
        backgroundColor: colors.white_1,
        borderWidth: 1,
        borderColor: colors.gray,
        borderRadius: 12,
        marginLeft: 10
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    }
})