import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 4,
  },
  text: {
    margin: 4,
    fontSize: 18,
  },
  button: {
    margin: 4,
    padding: 8,
  },
  checkboxContainer: {
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
    borderColor:'gainsboro',
  },
  checkboxText: {
    color: 'black',
    fontWeight: 'bold',
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  btn1: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
  },
  dateButton: {
    backgroundColor: '#ddd',
    padding: 10,
    margin: 8,
    borderRadius: 5,
    alignItems: 'center',
  },
  plusButton: {
    flexDirection: 'row',
    backgroundColor: '#2196F3',
    borderRadius: 50,
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  btntxt:{
    color: 'white',
    padding: 5,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  textInput: {
    height: 50,
    borderColor: '#2196F3',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    margin: 10,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  texttitle: {
    margin: 4,
    fontSize: 25,
    fontWeight: 'bold',
  },
  btn12:{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      margin: 10,
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
    marginVertical: 8,
    borderColor: '#2196F3',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    elevation: 2,
  },
  dateInput: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  iconContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  equalBtn: {
    flex: 1,
    marginHorizontal: 5,
  },

});

export default styles;
