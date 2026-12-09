
cmake_minimum_required(VERSION 3.5)
project(rnapp)

set(CMAKE_SKIP_BUILD_RPATH TRUE)
set(OH_MODULE_DIR "${CMAKE_CURRENT_SOURCE_DIR}/../../../oh_modules")
set(OH_MODULES "${CMAKE_CURRENT_SOURCE_DIR}/../../../oh_modules")
set(OH_MODULES_DIR "${CMAKE_CURRENT_SOURCE_DIR}/../../../../oh_modules")
set(RNOH_APP_DIR "${CMAKE_CURRENT_SOURCE_DIR}")
set(NODE_MODULES "${CMAKE_CURRENT_SOURCE_DIR}/../../../../../node_modules")

message(NOTICE "[CMake]========================================")
message(NOTICE "[CMake]CMAKE_CURRENT_SOURCE_DIR为: ${CMAKE_CURRENT_SOURCE_DIR}")
message(NOTICE "[CMake]OH_MODULES_DIR: ${OH_MODULES_DIR}")
message(NOTICE "[CMake]========================================")

include("${CMAKE_CURRENT_SOURCE_DIR}/autolinking.cmake")


set(RNOH_CPP_DIR "${OH_MODULE_DIR}/@rnoh/react-native-openharmony/src/main/cpp")
set(RNOH_GENERATED_DIR "${CMAKE_CURRENT_SOURCE_DIR}/generated")
set(CMAKE_ASM_FLAGS "-Wno-error=unused-command-line-argument -Qunused-arguments")
set(CMAKE_CXX_FLAGS "-fstack-protector-strong -Wl,-z,relro,-z,now,-z,noexecstack -s -fPIE -pie")
add_compile_definitions(WITH_HITRACE_SYSTRACE)
set(WITH_HITRACE_SYSTRACE 1) # for other CMakeLists.txt files to use

add_subdirectory("${OH_MODULE_DIR}/@react-native-ohos/react-native-screens/src/main/cpp" ./rnoh_screens)

add_subdirectory("${RNOH_CPP_DIR}" ./rn)


add_library(rnoh_app SHARED
    "./PackageProvider.cpp"
    "${RNOH_CPP_DIR}/RNOHAppNapiBridge.cpp"
)

autolink_libraries(rnoh_app)
target_link_libraries(rnoh_app PUBLIC rnoh)
target_link_libraries(rnoh_app PUBLIC rnoh_screens)

message(NOTICE "[CMake]========================================")
