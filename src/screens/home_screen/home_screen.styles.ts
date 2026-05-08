import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  background: {
    padding: 30,
    flex: 1
  },
  title: {
    color: '#773be6',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10
  },
  description: {
    color: '#b3b3b3',
    fontSize: 15,

  },
  btn: {
    backgroundColor: '#773be6',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#4361ee',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
    marginTop: 10,
    marginBottom: 20
  },
  label: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  listitem: {
    width: '100%',
    height: 70,
    backgroundColor: '#dcdbff',
    borderRadius: 8,
    padding: 10,
    position: 'absolute'
  },
  listitemtitle: {
    fontSize: 20, fontWeight: '500', color: '#673dff'

  }, listitemdesc: {

  }, overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: '#111',
  },
  inputMulti: {
    height: 80,
    textAlignVertical: 'top',
  }, addBtn: {
    backgroundColor: '#773be6',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  addBtnLabel: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  }, sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    gap: 12,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
    flex: 1
  },
  btn_close: {
    fontSize: 16,
    color: '#ff2424',
    backgroundColor: '#f5e1e1',
    width: 32,
    height: 32,
    borderRadius: 8,
    textAlign: 'center',
    lineHeight: 32,
    overflow: 'hidden',
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal_title: {
    flexDirection: 'row'
  }, error_message: {
    color: "rgb(230, 71, 71)",

  }
});